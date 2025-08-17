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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="text-6xl mb-6">🤖</div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              AI Meeting Summarizer
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
            Transform your meeting transcripts into clear, actionable summaries
            with the power of AI
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Input */}
          <div className="space-y-6">
            {/* Transcript Input */}
            <Card title="Meeting Transcript" icon="📝" className="h-full">
              <TranscriptInput
                transcript={transcript}
                onTranscriptChange={setTranscript}
                disabled={isLoading}
              />
            </Card>

            {/* AI Instructions */}
            <Card title="AI Instructions" icon="🧠" className="h-full">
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
          <div className="space-y-6">
            {/* Generate Button */}
            <Button
              onClick={handleGenerateSummary}
              disabled={!canGenerate}
              loading={isLoading}
              size="lg"
              className="w-full h-16 text-lg font-semibold"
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

            {/* Summary Output */}
            <Card title="Generated Summary" icon="✨" className="h-full">
              <SummaryOutput
                summary={summary}
                onSummaryChange={setSummary}
                isGenerating={isLoading}
                disabled={isSharing}
              />
            </Card>

            {/* Share Panel */}
            <Card title="Share Results" icon="📤" className="h-full">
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
        <footer className="text-center mt-16 pt-8 border-t border-white/10">
          <p className="text-white/60 text-sm">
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
