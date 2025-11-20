import time
from typing import Dict, Any, List
from .secrets_bruteforce import BruteForceCracker

class SecurityScanner:
    def __init__(self):
        self.cracker = BruteForceCracker()

    def scan_token(self, header: Dict[str, Any], payload: Dict[str, Any], token: str) -> Dict[str, Any]:
        vulnerabilities = []
        risk_score = 0

        # 1. Weak Algorithm Detection
        alg = header.get("alg", "none").lower()
        if alg == "none":
            vulnerabilities.append({
                "severity": "Critical",
                "title": "Algorithm is 'none'",
                "description": "The token is not signed and can be forged by anyone."
            })
            risk_score += 70
        elif alg == "hs256":
            # Check for weak secret
            is_weak, secret = self.cracker.check_weak_secret(token)
            if is_weak:
                vulnerabilities.append({
                    "severity": "High",
                    "title": "Weak HMAC Secret",
                    "description": f"The token uses HS256 with a weak secret: '{secret}'. It can be easily cracked."
                })
                risk_score += 40
            else:
                vulnerabilities.append({
                    "severity": "Low",
                    "title": "HS256 Algorithm Used",
                    "description": "HS256 is symmetric. Ensure the secret is strong and kept secure."
                })
                risk_score += 5

        elif alg == "rs256":
             # In a real scenario, we'd check if the public key is available and valid.
             # For practice, we'll just note it.
             pass

        # 2. Expiration & Timing Issues
        current_time = time.time()
        exp = payload.get("exp")
        if not exp:
            vulnerabilities.append({
                "severity": "High",
                "title": "Missing Expiration (exp)",
                "description": "The token has no expiration time and will be valid forever."
            })
            risk_score += 20
        else:
            if exp < current_time:
                vulnerabilities.append({
                    "severity": "Medium",
                    "title": "Token Expired",
                    "description": "The token has expired."
                })
                risk_score += 10
            elif exp > current_time + (30 * 24 * 3600): # > 30 days
                 vulnerabilities.append({
                    "severity": "Medium",
                    "title": "Long-Lived Token",
                    "description": "The token is valid for more than 30 days."
                })
                 risk_score += 10

        iat = payload.get("iat")
        if iat and iat > current_time + 60: # 60s clock skew
             vulnerabilities.append({
                "severity": "Medium",
                "title": "Issued in Future",
                "description": "The 'iat' claim is in the future. Check for clock skew."
            })
             risk_score += 10

        # 3. Claim Vulnerability Detection
        required_claims = ["iss", "aud", "iat"]
        missing_claims = [c for c in required_claims if c not in payload]
        if missing_claims:
             vulnerabilities.append({
                "severity": "Medium",
                "title": "Missing Standard Claims",
                "description": f"Missing claims: {', '.join(missing_claims)}"
            })
             risk_score += 10 * len(missing_claims)

        # Suspicious roles
        roles = payload.get("roles", []) or payload.get("role", [])
        if isinstance(roles, str): roles = [roles]
        if "admin" in roles or "superuser" in roles:
             vulnerabilities.append({
                "severity": "Medium",
                "title": "Privileged Role Detected",
                "description": "Token contains 'admin' or 'superuser' role. Ensure this is intended."
            })
             risk_score += 10

        # 4. Known Public Key Injection Issues (kid)
        kid = header.get("kid", "")
        if "../../" in kid or "etc/passwd" in kid:
             vulnerabilities.append({
                "severity": "High",
                "title": "Directory Traversal in 'kid'",
                "description": "The 'kid' header contains characters suggesting a directory traversal attack."
            })
             risk_score += 30

        # 5. Token Size Anomaly
        if len(token) < 100:
             vulnerabilities.append({
                "severity": "Low",
                "title": "Suspiciously Small Token",
                "description": "The token is very small, which might indicate missing data."
            })
        elif len(token) > 4096:
             vulnerabilities.append({
                "severity": "Medium",
                "title": "Large Token Size",
                "description": "The token is larger than 4KB. This may impact performance or leak data."
            })
             risk_score += 10

        # Clamp risk score
        risk_score = min(100, risk_score)
        
        # Determine Risk Level
        risk_level = "Low"
        if risk_score >= 70: risk_level = "Critical"
        elif risk_score >= 40: risk_level = "High"
        elif risk_score >= 20: risk_level = "Medium"

        return {
            "vulnerabilities": vulnerabilities,
            "risk_score": risk_score,
            "risk_level": risk_level
        }
