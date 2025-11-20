from core.decoder import JWTDecoder
from core.scanner import SecurityScanner
from core.generator import TokenGenerator
import json

def test_backend():
    print("Testing Backend Modules...")
    
    # 1. Generate Weak Token
    print("\n[1] Generating Weak Token (HS256)...")
    token = TokenGenerator.generate_token("weak_hs256")
    print(f"Token: {token[:20]}...")
    
    # 2. Decode Token
    print("\n[2] Decoding Token...")
    decoder = JWTDecoder()
    header, payload, sig, error = decoder.decode_token(token)
    if error:
        print(f"Error decoding: {error}")
        return
    print(f"Header: {header}")
    print(f"Payload: {payload}")
    
    # 3. Scan Token
    print("\n[3] Scanning Token...")
    scanner = SecurityScanner()
    results = scanner.scan_token(header, payload, token)
    print(f"Risk Score: {results['risk_score']}")
    print(f"Risk Level: {results['risk_level']}")
    print("Vulnerabilities:")
    for v in results['vulnerabilities']:
        print(f" - [{v['severity']}] {v['title']}")

    # 4. Test None Algo
    print("\n[4] Testing 'none' Algorithm...")
    none_token = TokenGenerator.generate_token("none_alg")
    h, p, s, e = decoder.decode_token(none_token)
    res = scanner.scan_token(h, p, none_token)
    print(f"Risk Level: {res['risk_level']}")
    found_none = any(v['title'] == "Algorithm is 'none'" for v in res['vulnerabilities'])
    print(f"Detected 'none' algo: {found_none}")

if __name__ == "__main__":
    test_backend()
