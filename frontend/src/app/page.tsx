"use client";

import { useState } from "react";
import { UploadDropzone } from "@/components/UploadDropzone";
import { DocumentInfo } from "@/components/DocumentInfo";
import { getDocument, DocumentMetadata } from "@/lib/api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [document, setDocument] = useState<DocumentMetadata | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleUploadComplete = async (documentId: string) => {
    setIsLoading(true);
    try {
      const doc = await getDocument(documentId);
      setDocument(doc);
    } catch (error) {
      toast.error("Failed to load document details");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 bg-black text-white min-h-screen">
      <div className="w-full max-w-4xl space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            AcroForm AI
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            Upload your PDF documents to seamlessly extract metadata and convert forms with AI.
          </p>
        </div>

        {!document && !isLoading && (
          <UploadDropzone onUploadComplete={handleUploadComplete} />
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center space-y-4 mt-12">
            <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
            <p className="text-zinc-400">Loading document details...</p>
          </div>
        )}

        {document && !isLoading && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <DocumentInfo document={document} />
            <div className="text-center">
              <button
                onClick={() => setDocument(null)}
                className="text-zinc-400 hover:text-white underline underline-offset-4 text-sm transition-colors"
              >
                Upload another document
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
