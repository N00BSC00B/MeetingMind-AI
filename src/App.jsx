import React, { useState, useCallback } from "react";
import axios from "axios";

// Components
import TranscriptInput from "./components/TranscriptInput.jsx";
import PromptSelector from "./components/ui/PromptSelector.jsx";
import SummaryOutput from "./components/ui/SummaryOutput.jsx";
import SharePanel from "./components/SharePanel.jsx";
import Button from "./components/ui/Button.jsx";
import Card from "./components/ui/Card.jsx";
import ToastContainer from "./components/ui/Toast.jsx";

// Hooks
import { useToast } from "./hooks/useToast.js";

// Constants and Utils
import { API_ENDPOINTS } from "./constants/index.js";

function App() {
  // State management
  const [transcript, setTranscript] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  // Toast notifications
  const { toasts, showSuccess, showError, removeToast } = useToast();

  // Get final prompt to use
  const getFinalPrompt = useCallback(() => {
    if (customPrompt.trim()) {
      return customPrompt.trim();
    }
    if (selectedPrompt) {
      return selectedPrompt.prompt;
    }
    return "";
  }, [customPrompt, selectedPrompt]);

  // Handle summary generation
  const handleGenerateSummary = async () => {
    if (!transcript.trim()) {
      showError("Please enter a meeting transcript or upload a file");
      return;
    }

    setIsLoading(true);
    setSummary("");

    try {
      const response = await axios.post(
        `${API_ENDPOINTS.BASE_URL}${API_ENDPOINTS.SUMMARIZE}`,
        {
          transcript: transcript.trim(),
          customPrompt: getFinalPrompt(),
        }
      );

      if (response.data.summary) {
        setSummary(response.data.summary);
        showSuccess("Summary generated successfully! 🎉");
      } else {
        throw new Error("No summary received");
      }
    } catch (err) {
      console.error("Error generating summary:", err);
      showError(
        err.response?.data?.error ||
          "Failed to generate summary. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handle email sharing
  const handleShare = async (email) => {
    if (!summary.trim()) {
      showError("No summary to share. Please generate a summary first.");
      return;
    }

    setIsSharing(true);

    try {
      const response = await axios.post(
        `${API_ENDPOINTS.BASE_URL}${API_ENDPOINTS.SHARE}`,
        {
          summary: summary.trim(),
          recipientEmail: email,
        }
      );

      if (response.data.status === "success") {
        showSuccess(`Summary shared successfully to ${email}! 📧`);
      } else {
        throw new Error("Failed to share summary");
      }
    } catch (err) {
      console.error("Error sharing summary:", err);
      showError(
        err.response?.data?.error ||
          "Failed to share summary. Please try again."
      );
    } finally {
      setIsSharing(false);
    }
  };

  // Handle prompt selection
  const handlePromptSelect = (template) => {
    if (selectedPrompt?.id === template.id) {
      setSelectedPrompt(null);
    } else {
      setSelectedPrompt(template);
    }
  };

  const canGenerate = transcript.trim() && !isLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/8 to-cyan-500/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-teal-500/6 to-emerald-500/6 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-r from-cyan-500/4 to-blue-500/4 rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 sm:px-8 lg:px-12 py-16">
        {/* Header */}
        <header className="text-center mb-20 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight px-4">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
              AI Meeting Summarizer
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed px-4">
            Transform your meeting transcripts into clear, actionable summaries
            using AI
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start w-full max-w-7xl">
          {/* Left Column - Input */}
          <div className="space-y-6 lg:space-y-10 flex flex-col">
            {/* Transcript Input */}
            <Card title="Meeting Transcript" className="h-full">
              <TranscriptInput
                transcript={transcript}
                onTranscriptChange={setTranscript}
                disabled={isLoading}
              />
            </Card>

            {/* AI Instructions */}
            <Card title="AI Instructions" className="h-full">
              <PromptSelector
                selectedPrompt={selectedPrompt}
                onPromptSelect={handlePromptSelect}
                customPrompt={customPrompt}
                onCustomPromptChange={setCustomPrompt}
                disabled={isLoading}
              />
            </Card>
          </div>

          {/* Right Column - Output */}
          <div className="space-y-6 lg:space-y-10 flex flex-col">
            {/* Generate Button */}
            <div className="flex justify-center py-6">
              <Button
                onClick={handleGenerateSummary}
                disabled={!canGenerate}
                loading={isLoading}
                size="md"
                className="px-10 py-4 text-base font-medium"
              >
                {isLoading ? (
                  <>
                    <div className="modern-spinner mr-3 w-5 h-5"></div>
                    Generating Summary...
                  </>
                ) : (
                  <>
                    <svg
                      className="w-5 h-5 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    Generate Summary
                  </>
                )}
              </Button>
            </div>

            {/* Summary Output */}
            <Card title="Generated Summary" className="h-full">
              <SummaryOutput
                summary={summary}
                onSummaryChange={setSummary}
                isGenerating={isLoading}
                disabled={isSharing}
              />
            </Card>

            {/* Share Panel */}
            <Card title="Share Results" className="h-full">
              <SharePanel
                summary={summary}
                onShare={handleShare}
                isSharing={isSharing}
                disabled={isLoading}
              />
            </Card>
          </div>
        </div>

        {/* Simple Footer */}
        <footer className="text-center mt-20 pt-12 border-t border-gray-700/30 w-full max-w-6xl">
          <p className="text-gray-400 text-sm">
            Powered by AI • Built with React
          </p>
        </footer>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;
