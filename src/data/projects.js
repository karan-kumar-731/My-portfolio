export const HERO_PROJECT = {
  title: "SkoolPilot",
  subtitle: "Multi-Tenant School ERP SaaS",
  status: "Live · Used by real schools",
  context: "Personal Product",
  description:
    "Independently architected and launched a multi-tenant School ERP SaaS that is live with real schools. A single deployment serves many schools with isolated data, four role-based web portals, and a companion Android app — covering the full academic workflow from admissions to results.",
  highlights: [
    "Multi-tenant architecture with per-tenant isolation",
    "Admin, Teacher, Parent & Student portals",
    "JWT authentication + RBAC across tenants",
    "Admissions, Attendance, Fees, Exams & Timetabling",
    "Android app (Expo / React Native) with OTA updates",
    "Automated PDF generation + Cloudinary watermarking",
  ],
  stack: [
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma ORM",
    "Neon",
    "JWT",
    "RBAC",
    "React Native",
    "Render",
    "Vercel",
    "Cloudinary",
  ],
  live: "https://personal-project-ynup.vercel.app/",
  github: "https://github.com/karan-kumar-731",
};

export const PROJECTS = [
  {
    title: "AI Chatbot — Enterprise Knowledge",
    tag: "Client · Orbis Financial",
    description:
      "A full-stack AI chatbot for enterprise knowledge retrieval, built for Orbis Financial Corporation. A FastAPI backend serves LLM (GPT) responses through a RAG pipeline with vector and semantic search, grounded in domain-specific financial data.",
    stack: [
      "FastAPI",
      "Python",
      "Next.js",
      "LLM / GPT",
      "RAG",
      "Vector Search",
      "Semantic Search",
      "Prompt Engineering",
    ],
    features: [
      "RAG pipeline with vector + semantic search",
      "Prompt engineering grounded in financial data",
      "Chat UI with intent detection & dynamic data tables",
    ],
    github: "https://github.com/karan-kumar-731",
  },
  {
    title: "HRMS & CRM System",
    tag: "Business Platform",
    description:
      "An integrated HRMS and CRM platform for internal operations — covering employee management, attendance, task assignment, vendor management, and a lead/deal pipeline. Exposed through RESTful APIs with MySQL for relational data and MongoDB for documents.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "RBAC",
    ],
    features: [
      "Employee, attendance & task management",
      "Vendor management + lead/deal pipeline",
      "REST APIs · MySQL + MongoDB · deployed on IIS",
    ],
    github: "https://github.com/karan-kumar-731",
  },
];
