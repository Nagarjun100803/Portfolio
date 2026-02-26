export const portfolioData = {
  name: "NAGARJUN R",
  title: "Python Backend Engineer & Agentic AI Developer",
  location: "Chennai, India",
  tagline: "Building maintainable backend systems and intelligent agent workflows using FastAPI and LangGraph.",
  links: {
    github: "https://github.com/Nagarjun100803",
    linkedin: "https://linkedin.com/in/nagarjunr1",
    email: "mailto:nagarjunramakrishnan10@gmail.com",
    phone: "tel:+917708536847",
  },
  about: `Python Backend Engineer and Agentic AI Developer experienced in building FastAPI services and LangGraph-based agent systems. Focused on writing maintainable backend code using repository–service patterns and clear API design.

I regularly share and follow best practices to become a better Python backend engineer, with emphasis on clean architecture and reliable systems.`,
  skills: [
    { category: "Languages", items: ["Python", "SQL", "JavaScript", "HTML", "CSS"] },
    { category: "Backend", items: ["FastAPI", "SQLAlchemy", "asyncpg", "Pydantic", "REST APIs"] },
    { category: "AI/LLM", items: ["LangChain", "LangGraph", "LangSmith", "FastMCP"] },
    { category: "Data", items: ["Pandas", "NumPy", "Scikit-Learn", "Matplotlib"] },
    { category: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB (Basics)"] },
    { category: "Cloud", items: ["AWS (S3)", "IBM watsonx.ai"] },
    { category: "Concepts", items: ["OOP", "Design Principles", "DSA", "DB Schema Design"] },
    { category: "Tools", items: ["Git", "GitHub", "Streamlit", "Jupyter Notebook", "Excel"] },
  ],
  experience: [
    {
      company: "VRNeXGen Technologies, Chennai",
      role: "Lead Software Developer",
      period: "May 2025 – Present",
      highlights: [
        "Design and develop backend services and agent-based systems using FastAPI and LangGraph.",
        "Build and maintain REST APIs integrated with PostgreSQL and external AI services.",
        "Work on watsonx-based agent workflows and Python implementations.",
        "Guide team members on clean code practices and backend structure.",
      ],
    },
    {
      company: "ALLIES",
      role: "Machine Learning API Intern",
      period: "Apr 2024 – May 2024",
      highlights: [
        "Built FastAPI-based ML serving APIs using Pydantic validation.",
        "Focused on writing secure and well-structured API endpoints.",
      ],
    },
    {
      company: "AMPLE",
      role: "Trainee Data Analyst",
      period: "Jun 2023 – Aug 2023",
      highlights: [
        "Worked across data ingestion, modeling, and deployment.",
        "Built Streamlit dashboards and performed model tuning.",
      ],
    },
  ],
projects: [
  {
    title: "VRX Learn",
    tech: ["FastAPI", "PostgreSQL", "AWS S3"],
    description:
      "Built a structured Learning Management System replacing email-based material sharing.",
    highlights: [
      "Implemented three-tier architecture (Repository, Service,Presentation).",
      "Built scalable FastAPI backend with clear API contracts.",
      "Integrated AWS S3 for secure file storage and retrieval.",
      "Designed structured access control for users and courses.",
      "Replaced manual email sharing with centralized content management.",
    ],
  },
  {
    title: "VRX zMigEmulator",
    tech: ["Python", "Automation Scripts", "XML"],
    description:
      "Developed migration automation for mainframe emulator transition.",
    highlights: [
      "Built automation scripts to convert KMP and SRL into RFTL-compatible format.",
      "Generated XML configurations for users, sessions, and groups.",
      "Reduced manual setup effort during large-scale migration.",
      "Improved migration reliability by minimizing human errors.",
      "Designed reusable utilities for future emulator transitions.",
    ],
  },
  {
    title: "VRX ResumeLENS",
    tech: ["FastAPI", "PostgreSQL", "LangChain", "Streamlit"],
    description:
      "AI-based resume processing and structured filtering system.",
    highlights: [
      "Extracted structured candidate data using Pydantic schema validation.",
      "Stored parsed resume data in PostgreSQL for fast filtering.",
      "Built Streamlit interface for recruiter-friendly search.",
      "Reduced manual resume screening time significantly.",
      "Improved candidate discovery through multi-skill filtering.",
    ],
  },
  {
    title: "VRX Buddy",
    tech: ["LangChain", "LangSmith", "Pinecone", "FastAPI"],
    description: "RAG-based assistant over company website content.",
    highlights: [
      "Implemented structured content ingestion and chunking pipeline.",
      "Built semantic search using vector database integration.",
      "Enabled question answering with source attribution.",
      "Exposed assistant capabilities via FastAPI endpoints.",
      "Improved internal knowledge accessibility for users.",
    ],
  },
  {
    title: "VRX Scheduler X",
    status: "Under Development",
    tech: ["LangGraph", "FastAPI"],
    description:
      "Agent-based scheduling assistant using LangGraph and FastAPI.",
    highlights: [
      "Designing natural-language-driven scheduling workflows.",
      "Building agent orchestration using LangGraph.",
      "Creating extensible FastAPI backend for integrations.",
      "Planning support for WhatsApp, Outlook, and Gmail.",
      "Focusing on reliable meeting conflict resolution.",
    ],
  },
  {
    title: "VRX Visualizer",
    status: "Under Development",
    tech: ["Multi-agent", "Analytics"],
    description:
      "Multi-agent analytics system generating queries and visualizations.",
    highlights: [
      "Designing multi-agent architecture for analytics workflows.",
      "Building automated query generation from user prompts.",
      "Integrating visualization layer for insight presentation.",
      "Exploring safe code execution for generated analytics.",
      "Improving data exploration through agent collaboration.",
    ],
  },
  {
    title: "SETN Scholarship Management System",
    description: "Role-based scholarship workflow platform.",
    highlights: [
      "Built end-to-end scholarship workflow for beneficiaries, volunteers, and admins.",
      "Implemented role-based access control across the platform.",
      "Designed FastAPI backend with PostgreSQL integration.",
      "Enabled application tracking and verification workflow.",
      "Improved transparency in scholarship processing lifecycle.",
    ],
  },
  {
    title: "Inventory Management System",
    description:
      "Real-time inventory tracking system developed for Meenakshi project using Streamlit and PostgreSQL.",
    highlights: [
      "Built real-time inventory monitoring dashboard using Streamlit.",
      "Designed PostgreSQL schema for efficient stock tracking.",
      "Implemented low-stock visibility for faster decision making.",
      "Enabled simple and clean data entry workflows.",
      "Improved operational visibility for the Meenakshi project.",
    ],
  },
  {
    title: "AI Grader App",
    description:
      "Automated research paper evaluation tool for initial academic screening.",
    highlights: [
      "Analyzed research papers for grammar and writing quality.",
      "Detected missing or weak academic references.",
      "Generated structured feedback for authors and reviewers.",
      "Assigned automated quality scores for initial screening.",
      "Reduced manual review effort for professors.",
    ],
  },
],
  education: [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "Hindusthan College of Engineering & Technology",
      period: "2021 – 2025",
      details: "CGPA: 8.3",
    },
    {
      degree: "HSC",
      institution: "Town Higher Secondary School, Kumbakonam",
      details: "87%",
    },
    {
      degree: "SSLC",
      institution: "VGM Government Higher Secondary School, Darasuram",
      details: "84%",
    },
  ],
  certifications: [
    {
      title: "SQL (Basic) – HackerRank",
      url: "https://www.hackerrank.com/certificates/65aa5ee6ced5"
    },
    {
      title: "SQL (Intermediate) – HackerRank",
      url: "https://www.hackerrank.com/certificates/e8d8a8aa7172"
    },
    {
      title: "Dev Day: AI & Automation Unpacked",
      url: "https://www.virtualbadge.io/certificate-validator?credential=db772d0d-1439-4ec6-9295-4d9698886c80"
    }
  ],
};
