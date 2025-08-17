export const PROMPT_TEMPLATES = [
  {
    id: "executive",
    label: "Executive Summary",
    prompt:
      "Create a high-level executive summary focusing on key decisions, outcomes, and strategic implications. Keep it concise and business-focused.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "action-items",
    label: "Action Items Focus",
    prompt:
      "Extract and clearly list all action items, tasks, and follow-ups with responsible parties and deadlines. Organize by priority.",
    color: "from-teal-500 to-cyan-600",
  },
  {
    id: "technical",
    label: "Technical Deep Dive",
    prompt:
      "Provide a detailed technical summary including technical decisions, architecture discussions, implementation details, and technical challenges.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "project-status",
    label: "Project Status",
    prompt:
      "Summarize project progress, milestones achieved, blockers, risks, and next steps. Include timeline updates and resource requirements.",
    color: "from-indigo-500 to-blue-600",
  },
  {
    id: "decisions",
    label: "Key Decisions",
    prompt:
      "Focus on decisions made during the meeting, the reasoning behind them, alternatives considered, and their expected impact.",
    color: "from-cyan-500 to-teal-600",
  },
  {
    id: "client-update",
    label: "Client Update",
    prompt:
      "Create a client-friendly summary that highlights progress, achievements, and next steps in easy-to-understand language.",
    color: "from-teal-500 to-cyan-600",
  },
  {
    id: "retrospective",
    label: "Retrospective",
    prompt:
      "Summarize what went well, what could be improved, lessons learned, and action items for process improvement.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: "risk-analysis",
    label: "Risk Analysis",
    prompt:
      "Identify and analyze risks, issues, and dependencies discussed. Include mitigation strategies and ownership.",
    color: "from-indigo-500 to-blue-600",
  },
];

export const FILE_UPLOAD_CONFIG = {
  maxSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [".txt", ".md", ".docx"],
  allowedMimeTypes: [
    "text/plain",
    "text/markdown",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

export const API_ENDPOINTS = {
  BASE_URL: "http://localhost:3001/api",
  SUMMARIZE: "/summarize",
  SHARE: "/share",
  HEALTH: "/health",
};
