import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DocumentMetadata } from '@/lib/api';
import { FileText, HardDrive, Hash, Layers } from 'lucide-react';

interface DocumentInfoProps {
    document: DocumentMetadata;
}

export function DocumentInfo({ document }: DocumentInfoProps) {
    const formatBytes = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    return (
        <Card className="w-full max-w-2xl mx-auto mt-8 bg-zinc-900 border-zinc-800 text-zinc-100">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-400" />
                    Document Details
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                    <div className="flex items-center gap-3 text-zinc-400">
                        <FileText className="w-4 h-4" />
                        <span className="text-sm font-medium">Filename</span>
                    </div>
                    <span className="text-sm text-zinc-200">{document.filename}</span>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                    <div className="flex items-center gap-3 text-zinc-400">
                        <HardDrive className="w-4 h-4" />
                        <span className="text-sm font-medium">Size</span>
                    </div>
                    <span className="text-sm text-zinc-200">{formatBytes(document.size)}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                    <div className="flex items-center gap-3 text-zinc-400">
                        <Layers className="w-4 h-4" />
                        <span className="text-sm font-medium">Pages</span>
                    </div>
                    <span className="text-sm text-zinc-200">
                        {document.page_count ? document.page_count : 'Unknown'}
                    </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/50">
                    <div className="flex items-center gap-3 text-zinc-400">
                        <Hash className="w-4 h-4" />
                        <span className="text-sm font-medium">Document ID</span>
                    </div>
                    <span className="text-sm font-mono text-zinc-200">{document.id}</span>
                </div>
            </CardContent>
        </Card>
    );
}
