import jwt
import json
from typing import Dict, Any, Tuple

class JWTDecoder:
    @staticmethod
    def decode_token(token: str) -> Tuple[Dict[str, Any], Dict[str, Any], Dict[str, Any], str]:
        """
        Decodes a JWT token without verification.
        Returns: (header, payload, signature_info, error_message)
        """
        try:
            # Basic format check
            parts = token.split('.')
            if len(parts) != 3:
                return {}, {}, {}, "Invalid JWT format. Token must have 3 parts (header.payload.signature)."

            # Decode header (no verification)
            header = jwt.get_unverified_header(token)
            
            # Decode payload (no verification)
            # We use jwt.decode with verify=False to get the payload
            payload = jwt.decode(token, options={"verify_signature": False})

            # Signature info (just the raw signature part for now, maybe size)
            signature = parts[2]
            signature_info = {
                "raw": signature,
                "size": len(signature)
            }

            return header, payload, signature_info, ""

        except jwt.DecodeError as e:
            return {}, {}, {}, f"Failed to decode token: {str(e)}"
        except Exception as e:
            return {}, {}, {}, f"An unexpected error occurred: {str(e)}"
