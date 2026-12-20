/* Resume-aligned portfolio content. Keep public descriptions factual and client-safe. */
window.SITE_CONTENT = {
  profile: {
    name: "Kaiwalya Kshirsagar",
    title: "Enterprise AI Architect | AI / ML Engineer",
    location: "Pune, India",
    email: "kaiwalyakshirsagar@gmail.com",
    linkedin: "https://www.linkedin.com/in/kaiwalyakshirsagar",
    github: "https://github.com/kaiwalya19",
    resume: "assets/Kaiwalya_Kshirsagar_Resume.pdf"
  },
  blogs: [
    { category: "AI", date: "FIELD NOTE", read: "6 MIN READ", title: "Designing useful RAG workflows", excerpt: "Notes on grounding language-model responses in trusted knowledge, retrieval design and evaluation.", tag: "LLMs / RAG", url: "#contact" },
    { category: "Engineering", date: "FIELD NOTE", read: "7 MIN READ", title: "Building dependable enterprise APIs", excerpt: "Practical ideas from banking and enterprise integrations: clear contracts, secure exchange and maintainable services.", tag: "API DESIGN", url: "#contact" },
    { category: "Learning", date: "LEARNING LOG", read: "5 MIN READ", title: "From ML prototypes to production workflows", excerpt: "A learning path across model deployment, monitoring, CI/CD and operational reliability.", tag: "MLOPS", url: "#contact" }
  ],
  projects: [
    { number: "01", type: "AI SECURITY / GENAI", title: "PromptX — GenAI data protection", description: "Contributing to an AI security initiative focused on preventing confidential information from being exposed to external GenAI platforms and supporting safer AI-assisted workflows.", stack: ["GenAI", "Security", "Backend"] },
    { number: "02", type: "ENTERPRISE / IMF CLIENT", title: "Vulnerability management platform", description: "Developed and enhanced enterprise vulnerability-management workflows, integrating Qualys Vulnerability Management and ServiceNow through REST APIs and ML-based ticket classification.", stack: ["Python", "REST APIs", "Qualys", "ServiceNow"] },
    { number: "03", type: "AI AGENTS / RAG", title: "AI-assisted vulnerability analysis", description: "Built AI/LLM-assisted vulnerability analysis and remediation workflows using LangChain and RAG, alongside XGBoost risk-scoring and MLOps capabilities.", stack: ["LangChain", "RAG", "XGBoost", "MLOps"] },
    { number: "04", type: "BANKING / FINACLE", title: "Banking APIs & requirements automation", description: "Designed and supported SOAP/REST APIs across Finacle banking modules and built Python automation to extract requirements from Excel into API-ready JSON data files.", stack: ["Java", "Python", "SOAP / REST", "C/C++"] }
  ],
  apps: [
    { icon: "◉", title: "ScreenWise", type: "ANDROID EXPERIMENT", description: "A personal screen-usage tracking app concept focused on awareness and healthier digital habits.", status: "EXPERIMENT" },
    { icon: "⌘", title: "Python engineering utilities", type: "DEVELOPER PRODUCTIVITY", description: "Automation helpers and scripts for repeatable engineering tasks, data preparation and API workflows.", status: "ONGOING" },
    { icon: "✳", title: "GenAI & RAG playground", type: "LEARNING LAB", description: "Hands-on experiments with LLMs, retrieval, agentic workflows, prompt engineering and evaluation.", status: "EVOLVING" }
  ],
  materials: [
    { type: "DOWNLOAD", title: "Resume — Enterprise AI Architect", detail: "One-page PDF profile and experience summary", icon: "↓", url: "assets/Kaiwalya_Kshirsagar_Resume.pdf" },
    { type: "CAPABILITY", title: "AI, GenAI & solution architecture", detail: "LLMs, RAG, agentic workflows, NLP, solution design and responsible AI", icon: "✳", url: "#about" },
    { type: "ENGINEERING", title: "ML / MLOps & cloud platforms", detail: "XGBoost, scikit-learn, TensorFlow, PyTorch, MLflow, AWS, Azure and containers", icon: "⌘", url: "#about" },
    { type: "INTEGRATION", title: "Enterprise engineering", detail: "Python, SQL, Java, C/C++, REST/SOAP, ServiceNow and Qualys", icon: "↗", url: "#about" }
  ]
};