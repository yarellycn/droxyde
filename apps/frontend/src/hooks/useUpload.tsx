import { useState } from "react";

export const useUpload = (maxSize: number, allowedExt: string[] = []) => {
  const [file, setFile] = useState<File | Blob | null>(null);
  const [error, setError] = useState("");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    const extension = selected.name.split(".").pop()?.toLowerCase();

    if (selected.size > maxSize * 1024 * 1024)
      return setError("Fichier trop lourd");
    if (!allowedExt.includes(`.${extension}`))
      return setError(`Format interdit, extensions autorisés: ${allowedExt}`);
    setFile(selected);
    setError("");
  };

  return { file, setFile, error, handleFile };
};
