from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as PasswordError
from django.db import IntegrityError, transaction
from rest_framework import serializers
from rest_framework.decorators import api_view
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from users.email_verification import email_verification
from users.models import AuthSession, User
from ledger.api import AmountRequest
from ledger.services import post, wallet_for

class TransferInput(AmountRequest):
    source_wallet = serializers.ChoiceField(choices=["interest"], default="interest")
    destination_wallet = serializers.ChoiceField(choices=["deposit"], default="deposit")

@api_view(["POST"])
def transfer(request):
    form = TransferInput(data=request.data)
    form.is_valid(raise_exception=True)
    data = form.validated_data
    entry = post(
        reference=f"wallet-transfer:{request.user.pk}:{data['request_key']}",
        debit=wallet_for(request.user, "interest"),
        credit=wallet_for(request.user, "deposit"),
        amount=data["amount"], kind="wallet_transfer", description="Interest to Deposit Wallet transfer",
    )
    return Response({"reference": entry.reference, "amount": str(entry.amount)}, status=201)

class Profile(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "first_name", "last_name", "email", "referral_code"]
        read_only_fields = ["id", "username", "referral_code"]

@api_view(["GET", "PATCH"])
def me(request):
    if request.method == "GET":
        return Response(Profile(request.user).data)
    form = Profile(request.user, data=request.data, partial=True)
    form.is_valid(raise_exception=True)
    def save_profile():
        try:
            with transaction.atomic():
                user = User.objects.select_for_update().get(pk=request.user.pk)
                if user.email != request.user.email:
                    raise ValidationError("Your email has changed. Reload your profile and try again.")
                form.instance = user
                form.save()
        except IntegrityError as error:
            raise ValidationError({"email": "Email is already in use."}) from error
        return Response(form.data)

    email = form.validated_data.get("email", request.user.email)
    if email != request.user.email:
        return email_verification(
            request, purpose="change-email", recipient=request.user.email, identity=request.user.pk,
            payload=form.validated_data, action=save_profile,
        )
    return save_profile()

class PasswordChange(serializers.Serializer):
    current_password = serializers.CharField(trim_whitespace=False, max_length=128)
    password = serializers.CharField(trim_whitespace=False, max_length=128)
    confirm_password = serializers.CharField(trim_whitespace=False, max_length=128, required=False)

    def validate(self, data):
        if "confirm_password" in data and data["password"] != data["confirm_password"]:
            raise serializers.ValidationError({"confirm_password": "Passwords do not match."})
        return data

@api_view(["POST"])
def change_password(request):
    form = PasswordChange(data=request.data)
    form.is_valid(raise_exception=True)
    if not request.user.check_password(form.validated_data["current_password"]):
        raise ValidationError({"current_password": "Current password is incorrect."})
    password = form.validated_data["password"]
    try:
        validate_password(password, request.user)
    except PasswordError as error:
        raise ValidationError({"password": error.messages}) from error
    def save_password():
        user = User.objects.select_for_update().get(pk=request.user.pk)
        if user.password != request.user.password or user.email != request.user.email:
            raise ValidationError("Your credentials have changed. Sign in and try again.")
        user.set_password(password)
        user.save(update_fields=["password"])
        AuthSession.objects.filter(user=user).delete()
        response = Response({"ok": True})
        response.delete_cookie("sim_access", path="/api/", samesite="Lax")
        response.delete_cookie("sim_refresh", path="/api/auth/", samesite="Lax")
        return response

    return email_verification(
        request, purpose="change-password", recipient=request.user.email, identity=request.user.pk,
        payload=[request.user.password, password], action=save_password,
    )

