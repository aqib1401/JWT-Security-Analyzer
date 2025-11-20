import jwt

class BruteForceCracker:
    def __init__(self):
        # Practice level dictionary
        self.common_secrets = [
            "secret", "password", "123456", "12345678", "admin", "test",
            "jwt", "key", "supersecret", "mysupersecretkey", "auth"
        ]

    def check_weak_secret(self, token: str) -> tuple[bool, str]:
        """
        Attempts to verify the token signature using common weak secrets.
        Returns (True, secret) if cracked, else (False, "").
        """
        try:
            # We only care if it verifies, so we don't need to decode payload content
            # But pyjwt decode verifies signature by default.
            for secret in self.common_secrets:
                try:
                    jwt.decode(token, secret, algorithms=["HS256"])
                    return True, secret
                except jwt.InvalidSignatureError:
                    continue
                except Exception:
                    continue
            
            return False, ""
        except Exception:
            return False, ""
