from pydantic import BaseModel
from typing import Optional

class DocumentMetadata(BaseModel):
    id: str
    filename: str
    content_type: str
    size: int
    page_count: Optional[int] = None

class UploadResponse(BaseModel):
    success: bool
    document: DocumentMetadata
