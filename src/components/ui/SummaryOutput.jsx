import React, { useState } from "react";
import { copyToClipboard, formatCharCount } from "../../utils/index.js";

const SummaryOutput = ({
  summary,
  onSummaryChange,
  isGenerating = false,
  onShare,
  disabled = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!summary) return;

    const result = await copyToClipboard(summary);
    if (result.success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!summary) return;

    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meeting-summary-${
      new Date().toISOString().split("T")[0]
    }.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
              isGenerating
                ? "bg-orange-500/20 border border-orange-500/30"
                : summary
                ? "bg-green-500/20 border border-green-500/30"
                : "bg-gray-500/20 border border-gray-500/30"
            }`}
          >
            <svg
              className={`w-5 h-5 ${
                isGenerating
                  ? "text-orange-400"
                  : summary
                  ? "text-green-400"
                  : "text-gray-400"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">
              {isGenerating
                ? "Generating..."
                : summary
                ? "Summary Ready"
                : "Awaiting Input"}
            </h3>
            <p className="text-sm text-white/60">
              {isGenerating
                ? "AI is processing your transcript"
                : summary
                ? "Your summary is ready to review and share"
                : "Generate a summary to see results here"}
            </p>
          </div>
        </div>

        {summary && !isGenerating && (
          <div className="flex space-x-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center px-4 py-2.5 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl text-sm hover:from-blue-500/20 hover:to-cyan-500/20 hover:border-blue-500/30 transition-all duration-300 group"
              title="Copy to clipboard"
            >
              {copied ? (
                <>
                  <svg
                    className="w-4 h-4 mr-2 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-green-400 font-medium">Copied!</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="inline-flex items-center px-4 py-2.5 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl text-sm hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-500/30 transition-all duration-300 group"
              title="Download as text file"
            >
              <svg
                className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download
            </button>
          </div>
        )}
      </div>

      <div className="relative group">
        <textarea
          value={summary}
          onChange={(e) => onSummaryChange(e.target.value)}
          placeholder={
            isGenerating
              ? "AI is crafting your perfect summary..."
              : "Your intelligent summary will appear here. Generate from transcript to get started!"
          }
          className={`modern-textarea w-full h-96 resize-none ${
            isGenerating ? "cursor-wait" : ""
          } group-hover:shadow-xl transition-all duration-300`}
          disabled={disabled || isGenerating}
        />

        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-black/40 to-black/60 backdrop-blur-md rounded-xl">
            <div className="text-center p-8">
              <div className="relative mb-6">
                <div className="modern-spinner mx-auto w-12 h-12 mb-4"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full animate-ping"></div>
              </div>
              <h4 className="text-xl font-bold text-white mb-2">
                AI is Working
              </h4>
              <p className="text-white/70 text-sm max-w-xs mx-auto leading-relaxed">
                Processing your transcript with advanced language models...
              </p>

              {/* Progress indicators */}
              <div className="flex justify-center space-x-2 mt-4">
                <div
                  className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                ></div>
                <div
                  className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></div>
                <div
                  className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Enhancement overlay on hover */}
        {!isGenerating && summary && (
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center px-3 py-1 bg-white/10 rounded-lg backdrop-blur-sm">
              <svg
                className="w-3 h-3 mr-2 text-white/60"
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
              <span className="text-xs text-white/60">Click to edit</span>
            </div>
          </div>
        )}
      </div>

      {summary && !isGenerating && (
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center px-3 py-1.5 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-lg border border-blue-500/20">
              <svg
                className="w-4 h-4 mr-2 text-blue-400"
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
              <span className="text-blue-300 font-medium">
                {formatCharCount(summary.length)}
              </span>
            </div>

            <div className="flex items-center px-3 py-1.5 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20">
              <svg
                className="w-4 h-4 mr-2 text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-green-300 font-medium">Ready to use</span>
            </div>
          </div>

          {onShare && (
            <button
              onClick={onShare}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl text-sm hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <svg
                className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              Share via email
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default SummaryOutput;
