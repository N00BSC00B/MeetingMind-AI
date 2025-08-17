import React from "react";
import { useFileUpload } from "../../hooks/useFileUpload.js";

const FileUpload = ({ onFileContent, disabled = false }) => {
  const {
    isDragging,
    uploadError,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileSelect,
    clearError,
  } = useFileUpload();

  const handleDropWithContent = async (e) => {
    const result = await handleDrop(e);
    if (result.success) {
      onFileContent(result.content, result.fileName, result.fileSize);
    }
  };

  const handleFileSelectWithContent = async (e) => {
    const result = await handleFileSelect(e);
    if (result.success) {
      onFileContent(result.content, result.fileName, result.fileSize);
    }
    // Clear the input for re-selection
    e.target.value = "";
  };

  return (
    <div className="space-y-6">
      <div
        className={`file-upload-zone ${isDragging ? "drag-over" : ""} ${
          disabled ? "opacity-50 pointer-events-none" : ""
        } group relative`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDropWithContent}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <div className="relative z-10 space-y-6">
          {/* Upload icon with animation */}
          <div className="relative">
            <div className="w-20 h-20 mx-auto bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg
                className={`w-10 h-10 transition-all duration-300 ${
                  isDragging
                    ? "text-purple-400 scale-110"
                    : "text-white/60 group-hover:text-white/80"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>

            {/* Pulse rings */}
            {isDragging && (
              <>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 h-20 border-2 border-purple-400/50 rounded-2xl animate-ping"></div>
                <div
                  className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-16 border-2 border-purple-400/30 rounded-2xl animate-ping"
                  style={{ animationDelay: "0.5s" }}
                ></div>
              </>
            )}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              {isDragging ? "Drop your file here!" : "Upload Your Transcript"}
            </h3>
            <p className="text-white/70 text-base mb-6 max-w-md mx-auto leading-relaxed">
              {isDragging
                ? "Release to upload your transcript file"
                : "Drag & drop your meeting transcript or click to browse. We support multiple formats for your convenience."}
            </p>

            {/* Supported formats */}
            <div className="flex justify-center space-x-4 mb-6">
              {[
                { ext: "TXT", color: "blue" },
                { ext: "MD", color: "green" },
                { ext: "DOCX", color: "purple" },
              ].map(({ ext, color }) => (
                <div
                  key={ext}
                  className={`px-3 py-1 bg-${color}-500/10 border border-${color}-500/20 rounded-lg`}
                >
                  <span className={`text-${color}-300 text-xs font-bold`}>
                    .{ext}
                  </span>
                </div>
              ))}
            </div>

            <label className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-2 border-blue-500/20 hover:from-blue-500/20 hover:to-purple-500/20 hover:border-blue-500/40 rounded-2xl cursor-pointer transition-all duration-300 group/button">
              <svg
                className="w-5 h-5 mr-3 group-hover/button:scale-110 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              <span className="font-bold">Browse Files</span>
              <input
                type="file"
                className="hidden"
                accept=".txt,.md,.docx"
                onChange={handleFileSelectWithContent}
                disabled={disabled}
              />
            </label>

            {/* File size limit */}
            <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-white/50">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Maximum file size: 10MB</span>
            </div>
          </div>
        </div>
      </div>

      {uploadError && (
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 rounded-xl backdrop-blur-sm">
          <div className="flex items-center text-red-300">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center mr-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <div className="font-semibold">Upload Error</div>
              <div className="text-sm text-red-300/80">{uploadError}</div>
            </div>
          </div>
          <button
            onClick={clearError}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-xl transition-colors group"
            title="Dismiss error"
          >
            <svg
              className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
