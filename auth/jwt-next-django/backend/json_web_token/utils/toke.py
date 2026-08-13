from django.conf import settings
from utils import REFRESH_TOKEN_EXPIRY_MILLISECONDS, ACCESS_TOKEN_EXPIRY_MILLISECONDS


class JWTToken:
    def __init__(self):
        self.access_secret = settings.ACCESS_SECTE
        self.refresh_secret = settings.REFRESH_SECTET
        self.access_expire = REFRESH_TOKEN_EXPIRY_MILLISECONDS
        self.refresh_expire = ACCESS_TOKEN_EXPIRY_MILLISECONDS

    def sign_access_token(self, payload):
        pass

    def sign_refresh_token(self, payload):
        pass
