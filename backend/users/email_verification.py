import json
import secrets
from datetime import timedelta
from smtplib import SMTPException
from uuid import uuid4

from django.conf import settings
from django.core.mail import send_mail
from django.db import transaction
from django.utils import timezone
from django.utils.crypto import constant_time_compare, salted_hmac
from rest_framework import serializers
from rest_framework.exceptions import APIException, Throttled, ValidationError
from rest_framework.response import Response

from .models import EmailChallenge

LIFETIME = timedelta(minutes=10)
COOLDOWN = timedelta(minutes=1)
SEND_WINDOW = timedelta(hours=1)


class EmailDeliveryUnavailable(APIException):
    status_code = 503
    default_detail = "We couldn't send your verification code. Please try again shortly."


class VerificationInput(serializers.Serializer):
    verification_id = serializers.UUIDField(required=False)
    verification_code = serializers.RegexField(r"\A[0-9]{6}\Z", required=False)

    def validate(self, data):
        if ("verification_id" in data) != ("verification_code" in data):
            raise ValidationError("Enter the six-digit code from your email.")
        return data


def digest(label, value):
    return salted_hmac(f"bridgefunds.email.{label}", value, algorithm="sha256").hexdigest()


def email_verification(request, *, purpose, recipient, identity, payload, action, send=True, hide_delivery_error=False):
    verification = VerificationInput(data=request.data)
    verification.is_valid(raise_exception=True)
    supplied = verification.validated_data
    key = digest("identity", f"{purpose}:{identity}")
    binding = digest("payload", json.dumps([recipient, payload], sort_keys=True))
    now = timezone.now()
    if not supplied:
        if not recipient:
            raise ValidationError("Add an email address through support before continuing.")
        code = f"{secrets.randbelow(1_000_000):06d}"
        nonce = uuid4()
        with transaction.atomic():
            challenge, _ = EmailChallenge.objects.select_for_update().get_or_create(key=key)
            if challenge.sent_at and now - challenge.sent_at < COOLDOWN:
                raise Throttled(wait=COOLDOWN.total_seconds() - (now - challenge.sent_at).total_seconds())
            if now - challenge.window_started_at >= SEND_WINDOW:
                challenge.window_started_at = now
                challenge.send_count = 0
            if challenge.send_count >= 5:
                raise Throttled(wait=SEND_WINDOW.total_seconds() - (now - challenge.window_started_at).total_seconds())
            challenge.nonce = nonce
            challenge.binding = binding
            challenge.code_digest = digest("code", f"{nonce}:{code}") if send else ""
            challenge.sent_at = now
            challenge.attempts = 0
            challenge.send_count += 1
            challenge.save()
        if send:
            try:
                deliver_code(recipient, code)
            except (OSError, SMTPException, ValueError, EmailDeliveryUnavailable):
                EmailChallenge.objects.filter(key=key, nonce=nonce).update(code_digest="")
                if not hide_delivery_error:
                    raise EmailDeliveryUnavailable() from None
        response = Response({"verification_id": str(nonce), "resend_after": int(COOLDOWN.total_seconds())}, status=202)
        response["Cache-Control"] = "no-store"
        return response

    with transaction.atomic():
        challenge = EmailChallenge.objects.select_for_update().filter(key=key, nonce=supplied["verification_id"]).first()
        if (not challenge or not challenge.code_digest or not challenge.sent_at
                or now - challenge.sent_at >= LIFETIME or challenge.attempts >= 5
                or not constant_time_compare(challenge.binding, binding)):
            raise ValidationError("This code has expired or no longer matches your details. Request a new code.")
        if constant_time_compare(challenge.code_digest, digest("code", f"{challenge.nonce}:{supplied['verification_code']}")):
            response = action()
            challenge.code_digest = ""
            challenge.save(update_fields=["code_digest"])
            return response
        challenge.attempts += 1
        challenge.save(update_fields=["attempts"])
    raise ValidationError("That verification code is incorrect.")


def deliver_code(recipient, code):
    if settings.EMAIL_BACKEND == "django.core.mail.backends.smtp.EmailBackend" and not (
        settings.EMAIL_HOST_USER and settings.EMAIL_HOST_PASSWORD and settings.DEFAULT_FROM_EMAIL
    ):
        raise EmailDeliveryUnavailable()
    count = send_mail(
        "Your BridgeFunds verification code",
        f"Your code is {code}. It expires in 10 minutes. If you did not request it, ignore this email.",
        settings.DEFAULT_FROM_EMAIL, [recipient],
    )
    if count != 1:
        raise EmailDeliveryUnavailable()
