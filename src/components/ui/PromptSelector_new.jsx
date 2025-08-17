import React from "react";
import { PROMPT_TEMPLATES } from "../../constants/index.js";

const PromptSelector = ({
  selectedPrompt,
  onPromptSelect,
  customPrompt,
  onCustomPromptChange,
  disabled = false,
}) => {
  const handleTemplateSelect = (template) => {
    // Fill the custom prompt box with template text
    onCustomPromptChange(template.prompt);
    // Clear selected template since we're using custom prompt now
    if (selectedPrompt?.id === template.id) {
      onPromptSelect(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Custom Instructions Section */}
      <div>
        <div className="flex items-center mb-4">
          <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mr-3">
            <svg
              className="w-3 h-3 text-white"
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
          </div>
          <h3 className="text-lg font-semibold text-white">
            Custom Instructions
          </h3>
        </div>

        <div className="space-y-3">
          <textarea
            value={customPrompt}
            onChange={(e) => onCustomPromptChange(e.target.value)}
            placeholder="Enter your custom instructions for the AI summarizer..."
            disabled={disabled}
            rows={4}
            className="w-full px-4 py-3 bg-black/30 border border-gray-700/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all duration-200 resize-none"
          />
          <div className="flex justify-between items-center">
            <p className="text-xs text-gray-400">
              Provide specific instructions for how you want your meeting
              summarized
            </p>
            <span className="text-xs text-gray-500">
              {customPrompt.length}/500
            </span>
          </div>
        </div>
      </div>

      {/* Templates Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white">
              Quick Templates
            </h3>
          </div>

          <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-md">
            <span className="text-cyan-300 text-xs font-medium">
              {PROMPT_TEMPLATES.length} Available
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {PROMPT_TEMPLATES.map((template) => (
            <button
              key={template.id}
              onClick={() => handleTemplateSelect(template)}
              disabled={disabled}
              className="group relative p-3 rounded-lg border border-gray-700/50 bg-gradient-to-r from-gray-800/30 to-gray-900/30 hover:border-cyan-500/30 hover:from-cyan-500/5 hover:to-blue-500/5 transition-all duration-200 text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="font-medium text-white text-sm mb-1">
                {template.label}
              </div>
              <div className="text-gray-400 text-xs line-clamp-2">
                {template.prompt.substring(0, 60)}...
              </div>
            </button>
          ))}
        </div>

        <div className="mt-3">
          <p className="text-xs text-gray-500 text-center">
            Click any template to copy its instructions to the custom box above
          </p>
        </div>
      </div>
    </div>
  );
};

export default PromptSelector;
