export const profile = {
  name: "Ye Myint Htet",
  initials: "YM",
  title: "Software Engineer",
  location: "Mandalay, Myanmar",
  email: "yemyinthtet99999@gmail.com",
  github: "https://github.com/YeHtet99",
  linkedin: "https://www.linkedin.com/in/ye-myint-htet-73a88122/",
  summary:
    "I build clear, reliable applications for ESG reporting, carbon management, and HR operations."
};

export const navigation = [
  { label: "About", id: "about" },
  { label: "Disciplines", id: "disciplines" },
  { label: "Expertise", id: "expertise" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "work" },
  { label: "Contact", id: "contact" }
];

export const disciplines = [
  {
    id: "frontend",
    number: "01",
    phase: "INTERFACE",
    title: "Frontend Engineering",
    stack: "React · Next.js · TypeScript · Tailwind",
    description: "Building responsive interfaces, reusable components, and interactive dashboards.",
    diagram: "frontend"
  },
  {
    id: "backend",
    number: "02",
    phase: "LOGIC",
    title: "Backend & API Engineering",
    stack: "Node.js · Express · REST · Auth",
    description: "Developing API endpoints, authentication, business services, and application integrations.",
    diagram: "backend"
  },
  {
    id: "data",
    number: "03",
    phase: "DATA",
    title: "Data & Application Architecture",
    stack: "MongoDB · Mongoose · Data Models",
    description: "Structuring application data, managing relationships, and supporting reporting workflows.",
    diagram: "data"
  },
  {
    id: "delivery",
    number: "04",
    phase: "DELIVERY",
    title: "CI/CD & Deployment",
    stack: "GitHub Actions · Azure Pipelines · Docker",
    description: "Automating builds and tests, packaging applications, and managing deployment workflows.",
    diagram: "delivery"
  }
];

export const skills = [
  {
    id: "frontend",
    label: "Frontend engineering",
    index: "01",
    description:
      "Interfaces that turn dense product workflows into calm, legible experiences.",
    technologies: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "MobX"]
  },
  {
    id: "backend",
    label: "Backend engineering",
    index: "02",
    description:
      "Service boundaries, validation, and REST APIs that keep product logic understandable.",
    technologies: ["Node.js", "Express.js", "REST APIs", "Validation"]
  },
  {
    id: "data",
    label: "Databases",
    index: "03",
    description:
      "Data structures and query workflows for reporting-heavy applications.",
    technologies: ["MongoDB", "Mongoose", "Aggregation", "Redis"]
  },
  {
    id: "delivery",
    label: "Deployment & CI/CD",
    index: "04",
    description:
      "Delivery systems that make shipping a repeatable part of engineering.",
    technologies: ["GitHub Actions", "Azure Pipelines", "GitHub", "GitLab", "Azure DevOps"]
  }
];

export const experience = [
  {
    number: "01",
    role: "Software Engineer",
    company: "Evercomm Singapore",
    period: "Nov 2025 — Present",
    project: "NXStart",
    summary: "ESG reporting and dashboard workflows.",
    contributions: [
      "Worked on dashboard states when users changed reporting scope.",
      "Handled loading and failed requests to prevent stale KPI values from appearing.",
      "Contributed to target setup and data-entry workflows."
    ],
    tags: ["React", "MobX", "Node.js", "MongoDB"]
  },
  {
    number: "02",
    role: "Mid-Level Full Stack Developer",
    company: "Evercomm Singapore",
    period: "Sep 2023 — Oct 2025",
    project: "NXMap",
    summary: "Carbon emissions management and reporting.",
    contributions: [
      "Built features for emissions dashboards and activity records.",
      "Worked on reporting across parent companies, subsidiaries, and facilities.",
      "Contributed to CO₂e aggregation and Excel import and export workflows."
    ],
    tags: ["React", "Node.js", "Express", "MongoDB"]
  },
  {
    number: "03",
    role: "Junior Frontend Developer",
    company: "Kumo Solutions",
    period: "Jul 2022 — Aug 2023",
    project: "Alliance HRMS",
    summary: "Employee leave and attendance workflows for HR teams.",
    contributions: [
      "Built leave forms connected to permission-aware APIs.",
      "Worked on attendance reports with branch and department filters.",
      "Contributed to CSV, Excel, and PDF exports."
    ],
    tags: ["React", "REST APIs", "DataTables"]
  }
];

export const projects = [
  {
    id: "nxstart",
    code: "NX / 01",
    title: "NXStart",
    type: "Professional product",
    description: "ESG data management and reporting.",
    contribution: "Product systems for structured ESG workflows and reporting surfaces.",
    stack: ["React", "Node.js", "MongoDB", "Redis"],
    tone: "orange"
  },
  {
    id: "nxmap",
    code: "NX / 02",
    title: "NXMap",
    type: "Professional product",
    description: "Carbon emissions management.",
    contribution: "Carbon reporting flows and CO2e-focused services for data-rich applications.",
    stack: ["React", "Express.js", "MongoDB", "Excel"],
    tone: "blue"
  },
  {
    id: "alliance",
    code: "ALL / 03",
    title: "Alliance HRMS",
    type: "Professional product",
    description: "HR management system.",
    contribution: "HR workflows, React forms, reporting, and exports.",
    stack: ["React", "JavaScript", "REST APIs", "Reporting"],
    tone: "navy"
  }
];

export const chapters = [
  {
    id: "frontend",
    step: "01",
    title: "Frontend Architecture",
    kicker: "Make complexity legible",
    copy: "Interfaces are the first architecture users feel. I focus on clear states, useful hierarchy, and frontend systems that keep product workflows readable.",
    nodes: ["User interface", "React / Next.js", "State & forms"]
  },
  {
    id: "api",
    step: "02",
    title: "Backend & API Architecture",
    kicker: "Give every concern a boundary",
    copy: "Product logic becomes easier to evolve when services, validation, and REST APIs have clear responsibilities.",
    nodes: ["Product client", "Node / Express", "REST services"]
  },
  {
    id: "data",
    step: "03",
    title: "Data & State Management",
    kicker: "Structure the signal",
    copy: "Reporting products rely on dependable data paths: document models, aggregation, caching, and state that supports the work instead of obscuring it.",
    nodes: ["REST services", "MongoDB", "Redis cache"]
  },
  {
    id: "delivery",
    step: "04",
    title: "Infrastructure & Delivery",
    kicker: "Ship with a steady pulse",
    copy: "Repeatable delivery is part of the product. CI/CD workflows keep engineering momentum visible from commit to release.",
    nodes: ["GitHub / GitLab", "CI/CD pipeline", "Azure DevOps"]
  }
];
