import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { Doc } from "../types";
import { apiFetch } from "../api";

export function useUploadDocuments(
  onUploadComplete?: (uploadedFiles: File[]) => void,
) {
  const [docs, setDocs] = useState<Doc[]>([]);

  const upload = useMutation({
    mutationFn: async (files: FileList) => {
      const uploadedFiles = Array.from(files);

      for (const file of uploadedFiles) {
        const newDoc = { id: crypto.randomUUID(), name: file.name };
        setDocs((previous) => [...previous, newDoc]);

        const formData = new FormData();
        formData.append("file", file);

        await apiFetch<unknown>("/documents", {
          method: "POST",
          body: formData,
        });
      }

      return uploadedFiles;
    },
    onSuccess: (_uploadedFiles, files) => {
      onUploadComplete?.(Array.from(files));
    },
  });

  return {
    docs,
    uploadPending: upload.isPending,
    uploadDocuments: (files: FileList) => upload.mutate(files),
  };
}
