"use client";

import React, { useCallback, useState } from 'react';
import { UploadCloud, File as FileIcon } from 'lucide-react';
import { uploadDocument } from '@/lib/api';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

interface UploadDropzoneProps {
    onUploadComplete: (documentId: string) => void;
}

export function UploadDropzone({ onUploadComplete }: UploadDropzoneProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleFile = async (file: File) => {
        if (file.type !== 'application/pdf') {
            toast.error('Only PDF files are allowed');
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            toast.error('File exceeds 10MB limit');
            return;
        }

        setIsUploading(true);
        setProgress(0);

        try {
            const response = await uploadDocument(file, (p) => setProgress(p));
            toast.success('Document uploaded successfully');
            onUploadComplete(response.document.id);
        } catch (error: any) {
            toast.error(error.message || 'Failed to upload document');
        } finally {
            setIsUploading(false);
            setProgress(0);
        }
    };

    const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    }, []);

    const onFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto mt-8">
            <div
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                    isDragging 
                        ? 'border-blue-500 bg-blue-500/10' 
                        : 'border-zinc-700 bg-zinc-900 hover:border-zinc-500'
                }`}
            >
                {!isUploading ? (
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="p-4 bg-zinc-800 rounded-full">
                            <UploadCloud className="w-8 h-8 text-zinc-400" />
                        </div>
                        <div>
                            <p className="text-lg font-medium text-zinc-200">
                                Drag and drop your PDF here
                            </p>
                            <p className="text-sm text-zinc-500 mt-1">
                                or click to select a file (Max 10MB)
                            </p>
                        </div>
                        <label className="cursor-pointer">
                            <span className="inline-block bg-white text-black px-4 py-2 rounded-md font-medium text-sm hover:bg-zinc-200 transition-colors">
                                Select File
                            </span>
                            <input
                                type="file"
                                className="hidden"
                                accept="application/pdf"
                                onChange={onFileInput}
                            />
                        </label>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <div className="p-4 bg-zinc-800 rounded-full animate-pulse">
                            <FileIcon className="w-8 h-8 text-blue-400" />
                        </div>
                        <p className="text-lg font-medium text-zinc-200">Uploading...</p>
                        <div className="w-full max-w-xs space-y-2">
                            <Progress value={progress} className="h-2" />
                            <p className="text-sm text-zinc-400 text-right">{progress}%</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
