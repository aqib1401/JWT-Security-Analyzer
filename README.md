# JWT Security Analyzer

A powerful, practice-level cybersecurity tool designed to analyze JSON Web Tokens (JWTs) for common vulnerabilities, misconfigurations, and insecure authentication flows. Built with **FastAPI** (Backend) and **Next.js** (Frontend).

## Features

### 🔍 Security Scanner
- **Weak Algorithms**: Detects `none` algorithm and `HS256` with weak secrets.
- **Timing Attacks**: Checks for expired tokens, future `iat` (clock skew), and long-lived tokens.
- **Insecure Claims**: Flags missing standard claims (`iss`, `aud`, `exp`) and privileged roles (`admin`, `superuser`).
- **Kid Injection**: Detects directory traversal patterns in the `kid` header.
- **Risk Scoring**: Calculates a security risk score (0-100) with severity levels (Critical, High, Medium, Low).

### 🛠️ Token Generator
- Built-in tool to generate various test tokens for validation:
    - Weak HS256 (brute-forceable)
    - Expired Tokens
    - `None` Algorithm
    - Future Issued (Clock Skew)
    - Missing Claims
    - Strong/Valid Tokens

### 📊 Modern UI
- Clean, professional light theme.
- Responsive card-based layout.
- Real-time analysis and visualization.

## Tech Stack

- **Backend**: Python, FastAPI, PyJWT, Cryptography.
- **Frontend**: TypeScript, Next.js, Tailwind CSS.

## Installation & Running

### Prerequisites
- Python 3.8+
- Node.js 18+

### 1. Start the Backend

```bash
cd backend
# Create virtual environment (optional but recommended)
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python -m uvicorn main:app --reload --port 8000
```
The API will be available at `http://localhost:8000`.

### 2. Start the Frontend

```bash
cd frontend
# Install dependencies
npm install

# Run the development server
npm run dev
```
The UI will be available at `http://localhost:3000`.

## Usage

1.  Open `http://localhost:3000` in your browser.
2.  **Scan a Token**: Paste any JWT into the input box and click "Scan Token".
3.  **Generate a Token**: Use the "Generate Test Tokens" section to create vulnerable tokens for testing purposes.
4.  **Review Results**: Check the Risk Score and detailed Vulnerabilities list.

## Disclaimer

This tool is for **educational and testing purposes only**. Do not use it to analyze tokens you do not own or have explicit permission to test. The authors are not responsible for any misuse.
