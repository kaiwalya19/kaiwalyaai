/* Portfolio content aligned with the public resume and project descriptions. */
window.SITE_CONTENT = {
  profile: {
    name: "Kaiwalya Kshirsagar",
    title: "AI & Technology Professional",
    location: "Pune, India",
    email: "kaiwalyakshirsagar@gmail.com",
    linkedin: "https://www.linkedin.com/in/kaiwalyakshirsagar",
    github: "https://github.com/kaiwalya19",
    resume: "assets/Kaiwalya_Kshirsagar_Resume.pdf"
  },
  blogs: [],
  projects: [
    {
      number: "01",
      type: "AI SECURITY / GENAI",
      title: "PromptX — GenAI data protection",
      description: "Contributing to an AI security initiative designed to prevent confidential information from being exposed to external GenAI platforms such as ChatGPT and Claude. Focus areas include safer AI-assisted engineering workflows.",
      stack: ["GenAI", "Security", "Backend"],
      visual: "assets/visuals/project-promptx.svg",
      visualAlt: "Isometric security shield representing a GenAI prompt protection and policy layer"
    },
    {
      number: "02",
      type: "ENTERPRISE / IMF CLIENT",
      title: "Vulnerability management platform",
      description: "Enhanced an enterprise vulnerability-management platform; designed REST integrations with Qualys Vulnerability Management and ServiceNow; implemented ML-based vulnerability classification and remediation-ticket assignment.",
      stack: ["Python", "REST APIs", "Qualys", "ServiceNow"],
      visual: "assets/visuals/project-vulnerability.svg",
      visualAlt: "Isometric enterprise vulnerability management system connecting detection and remediation"
    },
    {
      number: "03",
      type: "AI AGENTS / RAG",
      title: "AI-assisted vulnerability analysis",
      description: "Built AI/LLM-assisted vulnerability analysis and remediation workflows using LangChain and RAG, alongside XGBoost risk-scoring and MLOps capabilities.",
      stack: ["LangChain", "RAG", "XGBoost", "MLOps"],
      visual: "assets/visuals/project-rag.svg",
      visualAlt: "Three-dimensional retrieval augmented generation architecture with documents, vector search and model nodes"
    },
    {
      number: "04",
      type: "BANKING / FINACLE",
      title: "Banking APIs & requirements automation",
      description: "Designed and supported SOAP/REST APIs for Finacle Payments, Trade Finance, Bill Pay, Limits and Collaterals. Built Python automation to extract requirements from Excel into API-ready JSON files. A related NLP/document-classification initiative reduced requirement-analysis effort by approximately 80% (project-reported).",
      stack: ["Java", "Python", "SOAP / REST", "C/C++"],
      visual: "assets/visuals/project-banking.svg",
      visualAlt: "Isometric banking API integration architecture connecting core banking and payment systems"
    }
  ],
  apps: [
    { icon: "✳", title: "AI / GenAI", type: "LLM SOLUTIONS", description: "LLMs, RAG, agentic workflows, prompt engineering, NLP, model evaluation and ML-based classification and risk scoring.", status: "CORE CAPABILITY" },
    { icon: "⌘", title: "Solution design", type: "ARCHITECTURE", description: "Business-to-technical translation, API and system integration, workflow design, requirements analysis, solution blueprinting and architecture trade-offs.", status: "CORE CAPABILITY" },
    { icon: "◈", title: "Responsible AI & security", type: "SECURITY ENGINEERING", description: "AI guardrails, human-review workflows, access-aware integrations, vulnerability management and secure data exchange.", status: "CORE CAPABILITY" },
    { icon: "▥", title: "ML / MLOps", type: "MODEL ENGINEERING", description: "XGBoost, scikit-learn, TensorFlow, PyTorch, MLflow, model deployment, CI/CD and monitoring.", status: "CORE CAPABILITY" },
    { icon: "☁", title: "Cloud & platforms", type: "PLATFORM ENGINEERING", description: "AWS (SageMaker, EC2, S3), Azure, Docker, Kubernetes, Terraform, Jenkins and Azure DevOps.", status: "CORE CAPABILITY" },
    { icon: "⌘", title: "Engineering", type: "SOFTWARE DEVELOPMENT", description: "Python, SQL, Java, C/C++, REST/SOAP APIs, pandas, NumPy, Postman, ServiceNow and Qualys.", status: "CORE CAPABILITY" }
  ],
  materials: []
};
