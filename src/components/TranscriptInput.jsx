import React, { useState } from "react";
import FileUpload from "./ui/FileUpload.jsx";
import { formatCharCount, formatFileSize } from "../utils/index.js";

const TranscriptInput = ({
  transcript,
  onTranscriptChange,
  disabled = false,
}) => {
  const [activeTab, setActiveTab] = useState("text");
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileContent = (content, fileName, fileSize) => {
    onTranscriptChange(content);
    setUploadedFile({ name: fileName, size: fileSize });
    setActiveTab("text"); // Switch to text tab to show the loaded content
  };

  const handleTextChange = (e) => {
    onTranscriptChange(e.target.value);
    if (uploadedFile) {
      setUploadedFile(null); // Clear file info when manually editing
    }
  };

  const clearTranscript = () => {
    onTranscriptChange("");
    setUploadedFile(null);
  };

  return (
    <div className="space-y-4">
      {/* Tab Headers */}
      <div className="flex space-x-2 p-2 bg-gradient-to-r from-white/5 to-white/10 rounded-xl backdrop-blur-sm border border-white/10">
        <button
          onClick={() => setActiveTab("text")}
          className={`tab-button flex-1 py-3 px-6 rounded-lg text-sm font-bold transition-all duration-300 ${
            activeTab === "text"
              ? "active"
              : "text-white/60 hover:text-white/80"
          }`}
          disabled={disabled}
        >
          <svg
            className="w-5 h-5 inline mr-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
          Text Input
        </button>

        <button
          onClick={() => setActiveTab("file")}
          className={`tab-button flex-1 py-3 px-6 rounded-lg text-sm font-bold transition-all duration-300 ${
            activeTab === "file"
              ? "active"
              : "text-white/60 hover:text-white/80"
          }`}
          disabled={disabled}
        >
          <svg
            className="w-5 h-5 inline mr-3"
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
          File Upload
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-[300px]">
        {activeTab === "text" ? (
          <div className="space-y-3">
            {uploadedFile && (
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl backdrop-blur-sm">
                <div className="flex items-center text-green-300">
                  <div className="w-10 h-10 bg-green-500/20 rounded-xl flex items-center justify-center mr-3">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold">{uploadedFile.name}</div>
                    <div className="text-sm text-green-300/70">
                      {formatFileSize(uploadedFile.size)} • Successfully loaded
                    </div>
                  </div>
                </div>
                <button
                  onClick={clearTranscript}
                  className="p-2 bg-green-500/20 hover:bg-green-500/30 rounded-xl transition-colors group"
                  title="Clear transcript"
                >
                  <svg
                    className="w-4 h-4 group-hover:rotate-90 transition-transform"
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

            <div className="relative group">
              <textarea
                value={transcript}
                onChange={handleTextChange}
                placeholder="Paste your meeting transcript here, or use the file upload tab to load from a document..."
                className="modern-textarea w-full h-80 resize-none group-hover:shadow-lg transition-shadow duration-300"
                disabled={disabled}
              />

              {transcript && !disabled && (
                <button
                  onClick={clearTranscript}
                  className="absolute top-4 right-4 p-2.5 bg-gradient-to-r from-red-500/10 to-pink-500/10 hover:from-red-500/20 hover:to-pink-500/20 border border-red-500/20 hover:border-red-500/30 rounded-xl transition-all duration-300 opacity-60 hover:opacity-100 group"
                  title="Clear transcript"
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
              )}

              {/* Character limit indicator */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="px-3 py-1 bg-white/10 rounded-lg backdrop-blur-sm">
                  <span className="text-xs text-white/60">
                    {transcript.length}/10000
                  </span>
                </div>
              </div>
            </div>

            {transcript && (
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-xl border border-blue-500/10">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-blue-300">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                    <span className="font-medium">
                      {formatCharCount(transcript.length)} characters
                    </span>
                  </div>

                  <div className="w-px h-4 bg-white/20"></div>

                  <div className="flex items-center space-x-2 text-purple-300">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 8h10m0 0V6a2 2 0 00-2-2H9a2 2 0 00-2 2v2m10 0v10a2 2 0 01-2 2H9a2 2 0 01-2-2V8m10 0H7"
                      />
                    </svg>
                    <span className="font-medium">
                      {
                        transcript
                          .split(/\s+/)
                          .filter((word) => word.length > 0).length
                      }{" "}
                      words
                    </span>
                  </div>
                </div>

                {transcript.length > 10000 && (
                  <div className="flex items-center px-3 py-1 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                    <svg
                      className="w-4 h-4 mr-2 text-orange-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.268 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                    <span className="text-orange-300 text-sm font-medium">
                      Large transcript
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <FileUpload onFileContent={handleFileContent} disabled={disabled} />
        )}
      </div>
    </div>
  );
};

export default TranscriptInput;
