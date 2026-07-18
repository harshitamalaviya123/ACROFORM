export interface DocumentMetadata {
    id: string;
    filename: string;
    content_type: string;
    size: number;
    page_count: number | null;
}

export interface UploadResponse {
    success: boolean;
    document: DocumentMetadata;
}

const API_BASE_URL = 'http://localhost:8000/api';

export const uploadDocument = (
    file: File,
    onProgress: (progress: number) => void
): Promise<UploadResponse> => {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${API_BASE_URL}/upload`);

        xhr.upload.onprogress = (event) => {
            if (event.lengthComputable) {
                const percentComplete = Math.round((event.loaded / event.total) * 100);
                onProgress(percentComplete);
            }
        };

        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    const response = JSON.parse(xhr.responseText);
                    resolve(response);
                } catch (error) {
                    reject(new Error('Invalid response from server'));
                }
            } else {
                try {
                    const error = JSON.parse(xhr.responseText);
                    reject(new Error(error.detail || 'Upload failed'));
                } catch {
                    reject(new Error('Upload failed'));
                }
            }
        };

        xhr.onerror = () => {
            reject(new Error('Network error occurred during upload'));
        };

        const formData = new FormData();
        formData.append('file', file);
        xhr.send(formData);
    });
};

export const getDocument = async (id: string): Promise<DocumentMetadata> => {
    const response = await fetch(`${API_BASE_URL}/documents/${id}`);
    if (!response.ok) {
        throw new Error('Failed to fetch document');
    }
    return response.json();
};
