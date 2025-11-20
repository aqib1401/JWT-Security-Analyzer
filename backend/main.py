from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from core.decoder import JWTDecoder
from core.scanner import SecurityScanner
from core.generator import TokenGenerator

app = FastAPI(title="JWT Security Analyzer")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ScanRequest(BaseModel):
    token: str

class GenerateRequest(BaseModel):
    type: str

@app.get("/")
async def root():
    return {"message": "JWT Security Analyzer API is running"}

@app.post("/api/scan")
async def scan_token(request: ScanRequest):
    token = request.token
    decoder = JWTDecoder()
    scanner = SecurityScanner()

    header, payload, signature_info, error = decoder.decode_token(token)
    
    if error:
        return {
            "success": False,
            "error": error
        }

    scan_results = scanner.scan_token(header, payload, token)

    return {
        "success": True,
        "header": header,
        "payload": payload,
        "signature_info": signature_info,
        "scan_results": scan_results
    }

@app.post("/api/generate")
async def generate_token(request: GenerateRequest):
    token = TokenGenerator.generate_token(request.type)
    return {"token": token}
