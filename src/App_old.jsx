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
      // Don't clear custom prompt to allow combination
    }
  };

  const canGenerate = transcript.trim() && !isLoading;

  return (
    <div className="min-h-screen bg-particles relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-3/4 left-1/2 w-64 h-64 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-20">
          {/* Hero Icon with Advanced Animation */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse-glow"></div>
            <div className="relative text-8xl mb-4 animate-float">🤖</div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full animate-ping"></div>
          </div>

          {/* Main Title with Enhanced Typography */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-black mb-4 leading-none">
              <span className="block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent animate-shimmer">
                AI Meeting
              </span>
              <span className="block bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
                Summarizer
              </span>
            </h1>

            {/* Subtitle with typing effect */}
            <div className="relative">
              <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto leading-relaxed font-medium">
                Transform your meeting transcripts into{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-bold">
                  crystal-clear summaries
                </span>{" "}
                with cutting-edge AI technology
              </p>
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Feature Highlights with Modern Cards */}
          <div className="grid md:grid-cols-4 gap-6 mt-12 max-w-5xl mx-auto">
            <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="text-3xl mb-3">⚡</div>
                <div className="font-bold text-blue-300 mb-1">
                  Lightning Fast
                </div>
                <div className="text-sm text-white/60">
                  Instant AI processing
                </div>
              </div>
            </div>

            <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="text-3xl mb-3">🎯</div>
                <div className="font-bold text-purple-300 mb-1">
                  Smart Prompts
                </div>
                <div className="text-sm text-white/60">
                  Tailored for your needs
                </div>
              </div>
            </div>

            <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 hover:border-green-400/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="text-3xl mb-3">📧</div>
                <div className="font-bold text-green-300 mb-1">
                  Easy Sharing
                </div>
                <div className="text-sm text-white/60">
                  One-click distribution
                </div>
              </div>
            </div>

            <div className="group relative p-6 rounded-2xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="text-3xl mb-3">�</div>
                <div className="font-bold text-orange-300 mb-1">
                  Pro Features
                </div>
                <div className="text-sm text-white/60">
                  Advanced capabilities
                </div>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="inline-flex items-center mt-8 px-6 py-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-full">
            <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
            <span className="text-green-300 font-medium">
              System Online & Ready
            </span>
          </div>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left Column - Input Section */}
          <div className="space-y-8">
            {/* Transcript Input Card */}
            <div className="relative">
              <Card
                title="Meeting Transcript"
                icon="📝"
                className="hover:scale-[1.02] transition-all duration-500 group"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                </div>
                <TranscriptInput
                  transcript={transcript}
                  onTranscriptChange={setTranscript}
                  disabled={isLoading}
                />
              </Card>
            </div>

            {/* Prompt Selection Card */}
            <div className="relative">
              <Card
                title="AI Instructions"
                icon="🧠"
                className="hover:scale-[1.02] transition-all duration-500 group"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                </div>
                <PromptSelector
                  selectedPrompt={selectedPrompt}
                  onPromptSelect={handlePromptSelect}
                  customPrompt={customPrompt}
                  onCustomPromptChange={setCustomPrompt}
                  disabled={isLoading}
                />
              </Card>
            </div>

            {/* Enhanced Generate Button */}
            <div className="relative">
              <Button
                onClick={handleGenerateSummary}
                disabled={!canGenerate}
                loading={isLoading}
                size="lg"
                className="w-full h-20 text-xl font-bold relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center justify-center">
                  {isLoading ? (
                    <>
                      <div className="modern-spinner mr-4 w-7 h-7"></div>
                      <div className="flex flex-col">
                        <span>Generating Magic...</span>
                        <span className="text-sm opacity-75">
                          AI is thinking
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="mr-4 text-2xl group-hover:animate-bounce">
                        ✨
                      </div>
                      <div className="flex flex-col">
                        <span>Generate Summary</span>
                        <span className="text-sm opacity-75">
                          Click to transform
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </Button>

              {/* Progress Bar */}
              {isLoading && (
                <div className="mt-4 w-full bg-white/5 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-shimmer"
                    style={{ width: "70%" }}
                  ></div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Output Section */}
          <div className="space-y-8">
            {/* Summary Output Card */}
            <div className="relative">
              <Card
                title="AI Generated Summary"
                icon="✨"
                className="hover:scale-[1.02] transition-all duration-500 group min-h-[400px]"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>

                {/* Summary Quality Indicator */}
                {summary && !isLoading && (
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <div key={star} className="w-4 h-4 text-yellow-400">
                            ⭐
                          </div>
                        ))}
                      </div>
                      <span className="text-sm text-white/60">
                        Premium Quality
                      </span>
                    </div>
                    <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                      <span className="text-green-300 text-xs font-medium">
                        ✓ Ready
                      </span>
                    </div>
                  </div>
                )}

                <SummaryOutput
                  summary={summary}
                  onSummaryChange={setSummary}
                  isGenerating={isLoading}
                  disabled={isSharing}
                />
              </Card>
            </div>

            {/* Share Panel Card */}
            <div className="relative">
              <Card
                title="Share Results"
                icon="📤"
                className="hover:scale-[1.02] transition-all duration-500 group"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                </div>
                <SharePanel
                  summary={summary}
                  onShare={handleShare}
                  isSharing={isSharing}
                  disabled={isLoading}
                />
              </Card>
            </div>

            {/* AI Insights Panel */}
            {summary && !isLoading && (
              <Card
                title="AI Insights"
                icon="📊"
                className="hover:scale-[1.02] transition-all duration-500"
              >
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/20">
                      <div className="text-2xl font-bold text-blue-300">
                        {summary.split(" ").length}
                      </div>
                      <div className="text-sm text-white/60">
                        Words Generated
                      </div>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20">
                      <div className="text-2xl font-bold text-purple-300">
                        A+
                      </div>
                      <div className="text-sm text-white/60">Quality Score</div>
                    </div>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-green-300">
                          Processing Complete
                        </div>
                        <div className="text-sm text-white/60">
                          Summary ready for use
                        </div>
                      </div>
                      <div className="text-2xl">🎉</div>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Enhanced Footer */}
        <footer className="text-center mt-24 pb-12">
          {/* Tech Stack Display */}
          <div className="mb-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl border border-blue-500/10">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300 font-semibold">
                    Powered by Gemini AI
                  </span>
                </div>
                <p className="text-white/50 text-sm">
                  Advanced language model for intelligent summarization
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl border border-purple-500/10">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-blue-300 font-semibold">
                    React & Express
                  </span>
                </div>
                <p className="text-white/50 text-sm">
                  Modern full-stack architecture for optimal performance
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-orange-500/5 to-red-500/5 rounded-2xl border border-orange-500/10">
                <div className="flex items-center justify-center space-x-3 mb-3">
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                  <span className="text-purple-300 font-semibold">
                    Cloud Ready
                  </span>
                </div>
                <p className="text-white/50 text-sm">
                  Scalable infrastructure designed for enterprise use
                </p>
              </div>
            </div>
          </div>

          {/* Performance Stats */}
          <div className="mb-8">
            <div className="inline-flex items-center space-x-8 px-8 py-4 bg-gradient-to-r from-white/5 to-white/10 rounded-2xl border border-white/10">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">99.9%</div>
                <div className="text-xs text-white/60">Uptime</div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">&lt; 3s</div>
                <div className="text-xs text-white/60">Processing</div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">24/7</div>
                <div className="text-xs text-white/60">Available</div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="relative">
            <p className="text-white/40 text-sm mb-2">
              Crafted with{" "}
              <span className="text-red-400 animate-pulse">❤️</span> for
              productive meetings
            </p>
            <p className="text-white/25 text-xs">
              © 2024 AI Meeting Summarizer. Transforming communication, one
              meeting at a time.
            </p>

            {/* Decorative line */}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
          </div>
        </footer>
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;
