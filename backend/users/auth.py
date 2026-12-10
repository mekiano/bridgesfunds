from datetime import timedelta

from django.middleware.csrf import CsrfViewMiddleware
from django.utils import timezone
from rest_framework.exceptions import PermissionDenied
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import AuthenticationFailed

from .models import AuthSession


def idle_limit(user):
    return timedelta(minutes=10 if user.is_staff else 15)


def active_sessions(user, token, now):
    return AuthSession.objects.filter(
        pk=token.get("session_id"), user=user, last_activity__gt=now - idle_limit(user),
    )

def check_csrf(request):
    check = CsrfViewMiddleware(lambda request: None)
    check.process_request(request)
    if check.process_view(request, lambda request: None, (), {}):
        raise PermissionDenied("CSRF validation failed.")

class CookieJWT(JWTAuthentication):
    def authenticate(self, request):
        token = request.COOKIES.get("sim_access")
        if not token:
            return None
        check_csrf(request)
        validated = self.get_validated_token(token)
        user = self.get_user(validated)
        if (validated.get("auth_revision", 0) != user.auth_revision
                or not active_sessions(user, validated, timezone.now()).exists()):
            raise AuthenticationFailed("Session expired.")
        return user, validated
