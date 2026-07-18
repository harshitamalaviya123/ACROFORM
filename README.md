# AcroForm AI

AI-powered PDF-to-AcroForm converter.

## Setup Instructions

### Backend (FastAPI)

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (if not already done):
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the development server:
   ```bash
   fastapi dev app/main.py
   # or
   uvicorn app.main:app --reload
   ```
   The API will be available at `http://localhost:8000`.

### Frontend (Next.js)

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The UI will be available at `http://localhost:3000`.

## Features
- Drag and drop file upload
- PDF validation
- Real-time progress indicator
- Modern dark-mode UI
- Metadata extraction using PyMuPDF
