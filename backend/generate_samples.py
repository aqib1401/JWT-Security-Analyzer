from core.generator import TokenGenerator
import os

def generate_samples():
    samples = []
    
    # 1. Weak HS256
    token = TokenGenerator.generate_token("weak_hs256")
    samples.append(f"=== Weak HS256 Token (Secret: 'secret') ===\n{token}\n")
    
    # 2. Expired
    token = TokenGenerator.generate_token("expired")
    samples.append(f"=== Expired Token ===\n{token}\n")
    
    # 3. None Algorithm
    token = TokenGenerator.generate_token("none_alg")
    samples.append(f"=== None Algorithm Token ===\n{token}\n")
    
    # 4. Future Issued
    token = TokenGenerator.generate_token("future_iat")
    samples.append(f"=== Future Issued Token (Clock Skew) ===\n{token}\n")
    
    # 5. Missing Claims
    token = TokenGenerator.generate_token("missing_claims")
    samples.append(f"=== Missing Standard Claims ===\n{token}\n")
    
    # 6. Strong Token
    token = TokenGenerator.generate_token("strong")
    samples.append(f"=== Strong Valid Token ===\n{token}\n")

    with open("samples.txt", "w") as f:
        f.write("\n".join(samples))
    
    print("samples.txt created successfully.")

if __name__ == "__main__":
    generate_samples()
