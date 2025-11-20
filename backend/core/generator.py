import jwt
import time
import datetime

class TokenGenerator:
    @staticmethod
    def generate_token(type: str) -> str:
        current_time = time.time()
        
        if type == "weak_hs256":
            # HS256 with weak secret
            payload = {
                "sub": "1234567890",
                "name": "John Doe",
                "iat": current_time,
                "exp": current_time + 3600
            }
            return jwt.encode(payload, "secret", algorithm="HS256")
            
        elif type == "expired":
            # Expired token
            payload = {
                "sub": "1234567890",
                "name": "Expired User",
                "iat": current_time - 7200,
                "exp": current_time - 3600
            }
            return jwt.encode(payload, "strong_secret_key_12345", algorithm="HS256")
            
        elif type == "none_alg":
            # None algorithm
            payload = {
                "sub": "1234567890",
                "name": "Hacker",
                "admin": True,
                "iat": current_time
            }
            # PyJWT doesn't easily support 'none' alg generation for security, 
            # so we construct it manually: header.payload.
            header = {"alg": "none", "typ": "JWT"}
            
            import base64
            def b64url(data):
                return base64.urlsafe_b64encode(json.dumps(data).encode()).decode().rstrip('=')
            
            import json
            return f"{b64url(header)}.{b64url(payload)}."
            
        elif type == "future_iat":
            # Issued in future
            payload = {
                "sub": "1234567890",
                "name": "Time Traveler",
                "iat": current_time + 3600,
                "exp": current_time + 7200
            }
            return jwt.encode(payload, "strong_secret_key_12345", algorithm="HS256")
            
        elif type == "missing_claims":
            # Missing exp, iss, etc
            payload = {
                "sub": "1234567890",
                "name": "Minimal User"
            }
            return jwt.encode(payload, "strong_secret_key_12345", algorithm="HS256")
            
        else:
            # Default strong token
            payload = {
                "sub": "1234567890",
                "name": "Secure User",
                "iat": current_time,
                "exp": current_time + 3600,
                "iss": "secure-auth-server",
                "aud": "jwt-analyzer"
            }
            return jwt.encode(payload, "very_strong_secret_key_that_is_long_enough", algorithm="HS256")
