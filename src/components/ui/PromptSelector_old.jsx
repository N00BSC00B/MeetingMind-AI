import React from "react";
import { PROMPT_TEMPLATES } from "../../constants/index.js";

const PromptSelector = ({
  selectedPrompt,
  onPromptSelect,
  customPrompt,
  onCustomPromptChange,
  disabled = false,
}) => {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mr-3">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            Smart Templates
          </h3>

          <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <span className="text-cyan-300 text-xs font-medium">
              {PROMPT_TEMPLATES.length} Available
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PROMPT_TEMPLATES.map((template) => (
            <button
              key={template.id}
              onClick={() => onPromptSelect(template)}
              disabled={disabled}
              className={`group relative p-4 rounded-2xl border-2 transition-all duration-300 ${
                selectedPrompt?.id === template.id
                  ? "border-cyan-500/50 bg-gradient-to-r from-cyan-500/10 to-blue-500/10"
                  : "border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50 hover:border-cyan-500/30 hover:from-cyan-500/5 hover:to-blue-500/5"
              } ${
                disabled
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer hover:scale-[1.02]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-left">
                    <div className="font-bold text-white text-sm">
                      {template.label}
                    </div>
                    <div className="text-gray-400 text-xs">
                      Click to activate
                    </div>
                  </div>
                </div>

                {selectedPrompt?.id === template.id && (
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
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
                )}
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mr-3">
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            Custom Instructions
          </h3>

          {customPrompt && (
            <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
              <span className="text-blue-300 text-xs font-medium">
                {customPrompt.length} chars
              </span>
            </div>
          )}
        </div>

        <div className="relative group">
          <textarea
            value={customPrompt}
            onChange={(e) => onCustomPromptChange(e.target.value)}
            placeholder="Describe exactly how you want your meeting summarized... Be specific about format, key points to focus on, and any special requirements."
            className="modern-textarea w-full h-32 resize-none group-hover:shadow-lg transition-shadow duration-300"
            disabled={disabled}
          />

          {/* Floating action hint */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="px-3 py-1 bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-xs text-white/60">
                Pro tip: Be specific!
              </span>
            </div>
          </div>
        </div>

        {/* Character counter and tips */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-white/50">
            {customPrompt
              ? `${customPrompt.length}/500`
              : "Add your own instructions for personalized summaries"}
          </span>
          {customPrompt && customPrompt.length > 400 && (
            <span className="text-orange-300 flex items-center">
              <svg
                className="w-3 h-3 mr-1"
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
              Keep it concise
            </span>
          )}
        </div>
      </div>

      {selectedPrompt && (
        <div className="relative p-6 bg-gradient-to-br from-cyan-500/8 to-blue-500/8 border border-cyan-500/20 rounded-2xl backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-t-2xl"></div>

          <div className="flex items-start space-x-4">
            <div className="flex-1">
              <h4 className="text-lg font-bold text-white mb-2">
                {selectedPrompt.label}
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedPrompt.prompt}
              </p>
            </div>
          </div>

          {/* Usage tip */}
          <div className="mt-4 p-3 bg-black/20 rounded-xl border border-gray-700/30">
            <div className="flex items-center text-xs text-gray-400">
              <svg
                className="w-4 h-4 mr-2 text-cyan-400"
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
              You can combine this template with custom instructions for even
              better results
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromptSelector;
