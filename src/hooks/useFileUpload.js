import { useState, useCallback } from "react";
import { validateFile, readFileAsText } from "../utils/index.js";
import { FILE_UPLOAD_CONFIG } from "../constants/index.js";

export const useFileUpload = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = useCallback(async (file) => {
    setUploadError("");

    // Validate file
    const validation = validateFile(file, FILE_UPLOAD_CONFIG);
    if (!validation.isValid) {
      setUploadError(validation.errors.join(", "));
      return { success: false, error: validation.errors.join(", ") };
    }

    try {
      // Read file content
      const content = await readFileAsText(file);
      return {
        success: true,
        content,
        fileName: file.name,
        fileSize: file.size,
      };
    } catch (error) {
      const errorMessage = "Failed to read file content";
      setUploadError(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, []);

  const handleDrop = useCallback(
    async (e) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      if (files.length === 0)
        return { success: false, error: "No files selected" };

      // Process first file only
      return await processFile(files[0]);
    },
    [processFile]
  );

  const handleFileSelect = useCallback(
    async (e) => {
      const files = Array.from(e.target.files);
      if (files.length === 0)
        return { success: false, error: "No files selected" };

      return await processFile(files[0]);
    },
    [processFile]
  );

  return {
    isDragging,
    uploadError,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
    clearError: () => setUploadError(""),
  };
};
