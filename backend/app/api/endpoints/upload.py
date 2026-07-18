from fastapi import APIRouter, UploadFile, File
from app.schemas.upload import UploadResponse, DocumentMetadata
from app.services import document_service

router = APIRouter()

@router.post("/upload", response_model=UploadResponse)
async def upload_document(file: UploadFile = File(...)):
    metadata = await document_service.save_uploaded_file(file)
    return UploadResponse(success=True, document=metadata)

@router.get("/documents/{doc_id}", response_model=DocumentMetadata)
def get_document(doc_id: str):
    return document_service.get_document_metadata(doc_id)
