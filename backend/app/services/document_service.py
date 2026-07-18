import os
import uuid
import json
import aiofiles
import fitz  # PyMuPDF
from fastapi import UploadFile, HTTPException
from app.core.config import settings
from app.schemas.upload import DocumentMetadata

async def save_uploaded_file(file: UploadFile) -> DocumentMetadata:
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")

    file.file.seek(0, 2)
    file_size = file.file.tell()
    file.file.seek(0)

    if file_size > settings.MAX_UPLOAD_SIZE:
        raise HTTPException(status_code=400, detail=f"File too large. Maximum size is {settings.MAX_UPLOAD_SIZE / (1024*1024):.0f} MB")

    doc_id = str(uuid.uuid4())
    doc_dir = os.path.join(settings.UPLOAD_DIR, doc_id)
    os.makedirs(doc_dir, exist_ok=True)

    file_path = os.path.join(doc_dir, "document.pdf")
    
    async with aiofiles.open(file_path, 'wb') as out_file:
        content = await file.read()
        await out_file.write(content)

    # Extract metadata using PyMuPDF
    try:
        doc = fitz.open(file_path)
        page_count = doc.page_count
        doc.close()
    except Exception as e:
        page_count = None

    metadata = DocumentMetadata(
        id=doc_id,
        filename=file.filename,
        content_type=file.content_type or "application/pdf",
        size=file_size,
        page_count=page_count
    )

    metadata_path = os.path.join(doc_dir, "meta.json")
    async with aiofiles.open(metadata_path, 'w') as meta_file:
        await meta_file.write(metadata.model_dump_json())

    return metadata

def get_document_metadata(doc_id: str) -> DocumentMetadata:
    doc_dir = os.path.join(settings.UPLOAD_DIR, doc_id)
    metadata_path = os.path.join(doc_dir, "meta.json")

    if not os.path.exists(metadata_path):
        raise HTTPException(status_code=404, detail="Document not found")

    with open(metadata_path, 'r') as f:
        data = json.load(f)
        return DocumentMetadata(**data)
