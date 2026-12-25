export const profile = {
  name: "Ye Myint Htet",
  initials: "YM",
  title: "Software Engineer",
  location: "Mandalay, Myanmar",
  email: "yemyinthtet99999@gmail.com",
  github: "https://github.com/YeHtet99",
  linkedin: "https://www.linkedin.com/in/ye-myint-htet-73a88122a/",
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
    stack: "React.js · Next.js · TypeScript · Tailwind",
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
      "Responsive interfaces for reporting, data entry, and everyday operations.",
    work: "Build reusable components, forms, dashboards, and clear loading and error states.",
    relatedProjects: ["NXStart", "Blue Onion", "Alliance HRMS"],
    technologies: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "MobX"]
  },
  {
    id: "backend",
    label: "Backend engineering",
    index: "02",
    description:
      "Application services and APIs that connect product workflows with data.",
    work: "Develop REST endpoints, validation, and reporting services using Node.js and Express.",
    relatedProjects: ["NXStart", "Blue Onion", "NXMap"],
    technologies: ["Node.js", "Express.js", "REST APIs", "Validation"]
  },
  {
    id: "data",
    label: "Databases",
    index: "03",
    description:
      "Data models and queries for reporting-heavy applications.",
    work: "Work with MongoDB models, aggregation pipelines, and Redis caching for reporting workflows.",
    relatedProjects: ["NXStart", "Blue Onion", "NXMap"],
    technologies: ["MongoDB", "Microsoft SQL", "Mongoose", "Aggregation", "Redis"]
  },
  {
    id: "delivery",
    label: "Deployment & CI/CD",
    index: "04",
    description:
      "Development workflows and tools for repeatable software delivery.",
    work: "Use CI/CD platforms and version-control tools to support development and delivery workflows.",
    relatedProjects: ["NXMap", "NXStart", "Blue Onion"],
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
    tags: ["React.js", "MobX", "JavaScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  },
  {
    number: "02",
    role: "Mid-Level Full Stack Developer",
    company: "Evercomm Singapore",
    period: "Sep 2023 — Oct 2025",
    project: "Blue Onion · NXMap",
    projectLabel: "Projects",
    summary: "Carbon accounting, emissions reporting, and ESG assurance workflows.",
    contributions: [
      "Built emissions calculation workflows for activity data and custom emission factors.",
      "Developed emissions dashboards, organizational breakdowns, and net-zero roadmaps.",
      "Worked on reporting, verification, certificates, and role-aware authenticated workflows.",
      "Built features for emissions dashboards and activity records.",
      "Worked on reporting across parent companies, subsidiaries, and facilities.",
      "Contributed to CO₂e aggregation and Excel import and export workflows."
    ],
    tags: ["React.js", "MobX", "JavaScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"]
  },
  {
    number: "03",
    role: "Junior Web Developer",
    company: "Kumo Solutions",
    period: "Jul 2022 — Aug 2023",
    project: "Alliance HRMS",
    summary: "Employee leave and attendance workflows for HR teams.",
    contributions: [
      "Built leave forms connected to permission-aware APIs.",
      "Worked on attendance reports with branch and department filters.",
      "Contributed to CSV, Excel, and PDF exports."
    ],
    tags: ["React.js", "JavaScript", "Node.js", "Express.js", "Microsoft SQL", "Bootstrap"]
  }
];

export const projects = [
  {
    id: "nxstart",
    code: "01",
    title: "NXStart",
    role: "Software Engineer",
    period: "Nov 2025 – Present",
    type: "ESG reporting platform",
    description: "An ESG reporting platform for data entry, targets, and dashboards.",
    context: "Teams work across reporting periods, organizations, and frameworks to manage disclosures and review ESG performance.",
    contributions: [
      "Built ESG data-entry and target-setup workflows with validation and organization-level configuration.",
      "Developed dashboard and reporting APIs for KPI summaries and target-versus-actual analysis.",
      "Handled loading, failed requests, and stale responses when reporting scope changes.",
      "Implemented reporting-year and reporting-period logic across ESG workflows.",
      "Delivered Excel import and export workflows and NXMap synchronization."
    ],
    stack: ["React.js", "JavaScript", "MobX", "Node.js", "Express.js", "MongoDB", "Bootstrap", "Material UI", "Tailwind CSS"],
    image: "/projects/nxstart.png",
    imageAlt: "NXStart ESG dashboard showing disclosure progress and completed targets",
    imageKind: "screenshot"
  },
  {
    id: "blue-onion",
    code: "02",
    title: "Blue Onion",
    role: "Mid-Level Full Stack Developer",
    period: "Sep 2024 – Oct 2025",
    type: "Carbon accounting & ESG assurance",
    description: "A carbon accounting and ESG assurance platform supporting emissions reporting and net-zero planning.",
    context: "Organizations manage emissions data, reporting configuration, and assurance workflows across reporting periods and user roles.",
    contributions: [
      "Built emissions calculation workflows for activity data and custom emission factors.",
      "Developed dashboards for year-to-date emissions, hotspots, and organizational breakdowns.",
      "Worked on net-zero roadmaps and reporting templates and configuration.",
      "Contributed to verification workflows, certificates, and auditor actions.",
      "Connected authenticated frontend workflows to backend services, including SSO and role-aware reporting."
    ],
    stack: ["React.js", "MobX", "JavaScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Material UI"],
    image: "/projects/blue-onion-logo.png",
    imageAlt: "Blue Onion logo",
    imageKind: "logo"
  },
  {
    id: "nxmap",
    code: "03",
    title: "NXMap",
    role: "Mid-Level Full Stack Developer",
    period: "Sep 2023 – Oct 2025",
    type: "Carbon emissions management",
    description: "A carbon emissions platform for organization-level reporting.",
    context: "NXMap brings together emissions data across company hierarchies, facilities, and reporting periods.",
    contributions: [
      "Developed emissions dashboards and organization-level breakdowns with configurable filters.",
      "Built report-generation workflows for creating, editing, previewing, and submitting reports.",
      "Implemented organization onboarding and company and facility hierarchy workflows.",
      "Developed aggregation and calculation services for company, asset, and activity data.",
      "Delivered Excel import and export workflows with workbook and row-level validation."
    ],
    stack: ["React.js", "JavaScript", "MobX", "Node.js", "Express.js", "MongoDB", "Bootstrap", "Material UI"],
    image: "/projects/nxmap.png",
    imageAlt: "NXMap emissions dashboard showing organizational greenhouse gas performance",
    imageKind: "screenshot"
  },
  {
    id: "alliance",
    code: "04",
    title: "Alliance HRMS",
    role: "Junior Web Developer",
    period: "Jul 2022 – Aug 2023",
    type: "HR operations",
    description: "Employee leave and attendance workflows for HR teams.",
    context: "The system supports leave requests, attendance reporting, filters, and exports for HR operations.",
    contributions: [
      "Developed interfaces for creating, viewing, editing, and cancelling leave requests.",
      "Integrated leave workflows with REST APIs for balances, approvers, and attachments.",
      "Built attendance and leave reports with month, branch, and department filters.",
      "Implemented reporting tables with CSV, Excel, and PDF export options.",
      "Built attendance-correction views connected to APIs for updating missing check-in and check-out records."
    ],
    stack: ["React.js", "JavaScript", "Node.js", "Express.js", "REST APIs", "DataTables", "Bootstrap", "Material UI", "Microsoft SQL"],
    image: "/projects/alliance-logo.png",
    imageAlt: "Alliance for Microfinance in Myanmar logo",
    imageKind: "logo"
  }
];

