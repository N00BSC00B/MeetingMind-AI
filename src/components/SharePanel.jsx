import React, { useState } from "react";
import { isValidEmail } from "../utils/index.js";
import Button from "./ui/Button.jsx";

const SharePanel = ({
  summary,
  onShare,
  isSharing = false,
  disabled = false,
}) => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    if (emailError) {
      setEmailError("");
    }
  };

  const handleShare = async () => {
    if (!email.trim()) {
      setEmailError("Please enter an email address");
      return;
    }

    if (!isValidEmail(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    if (!summary.trim()) {
      setEmailError("No summary to share. Please generate a summary first.");
      return;
    }

    setEmailError("");
    await onShare(email.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleShare();
    }
  };

  const canShare =
    summary && email && isValidEmail(email) && !isSharing && !disabled;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl flex items-center justify-center">
            <svg
              className="w-5 h-5 text-purple-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">Share Summary</h3>
            <p className="text-sm text-white/60">
              Send professionally formatted results
            </p>
          </div>
        </div>

        {summary && (
          <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
            <span className="text-green-300 text-xs font-medium">
              ✓ Ready to Share
            </span>
          </div>
        )}
      </div>

      <div className="space-y-5">
        <div className="space-y-3">
          <label className="flex items-center text-base font-semibold text-white mb-3">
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
                d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
              />
            </svg>
            Recipient Email Address
          </label>

          <div className="relative group">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              onKeyPress={handleKeyPress}
              placeholder="colleague@company.com"
              className={`modern-input w-full pr-12 group-hover:shadow-lg transition-all duration-300 ${
                emailError ? "border-red-500/50 focus:border-red-500" : ""
              }`}
              disabled={disabled || isSharing}
            />

            {email && isValidEmail(email) && !emailError && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-green-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>

          {emailError && (
            <div className="flex items-center p-3 bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 rounded-xl">
              <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center mr-3">
                <svg
                  className="w-4 h-4 text-red-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-red-300 text-sm">
                  Input Error
                </div>
                <div className="text-red-300/80 text-sm">{emailError}</div>
              </div>
            </div>
          )}
        </div>

        <Button
          onClick={handleShare}
          disabled={!canShare}
          loading={isSharing}
          className="w-full h-16 text-lg relative overflow-hidden group"
          variant={canShare ? "primary" : "secondary"}
        >
          <div className="flex items-center justify-center">
            {isSharing ? (
              <>
                <div className="modern-spinner mr-3 w-6 h-6"></div>
                <div className="flex flex-col">
                  <span>Sending Email...</span>
                  <span className="text-sm opacity-75">Please wait</span>
                </div>
              </>
            ) : (
              <>
                <div className="mr-3 text-xl group-hover:animate-bounce">
                  📧
                </div>
                <div className="flex flex-col">
                  <span>Share Summary</span>
                  <span className="text-sm opacity-75">Send via email</span>
                </div>
              </>
            )}
          </div>
        </Button>

        {!summary && (
          <div className="p-4 bg-gradient-to-r from-orange-500/5 to-red-500/5 border border-orange-500/10 rounded-xl">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-3 text-orange-400"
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
              <div>
                <div className="font-semibold text-orange-300 text-sm">
                  No Summary Available
                </div>
                <div className="text-orange-300/80 text-sm">
                  Generate a summary first to enable sharing
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Email Preview Card */}
      <div className="p-6 bg-gradient-to-br from-blue-500/5 to-purple-500/5 border border-blue-500/10 rounded-2xl backdrop-blur-sm">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </div>

          <div className="flex-1">
            <h4 className="text-lg font-bold text-white mb-3 flex items-center">
              Email Preview
              <div className="ml-3 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            </h4>

            <div className="space-y-3 text-sm">
              <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-blue-300">Subject:</span>
                  <span className="text-white/60">
                    Meeting Summary - {new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3">
                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="font-semibold text-purple-300 mb-1">
                    Design
                  </div>
                  <div className="text-white/60 text-xs">
                    Professional HTML template with branding
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                  <div className="font-semibold text-green-300 mb-1">
                    Mobile Ready
                  </div>
                  <div className="text-white/60 text-xs">
                    Responsive layout for all devices
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharePanel;
