export const personalInfo = {
  name: "Venkatraj D",
  title: "Software Engineer | SAPUI5 / Fiori & ABAP Developer",
  location: "Bangalore, India",
  email: "venkatrajd4@gmail.com",
  linkedin: "https://www.linkedin.com/in/venkatraj-d-07009526b",
  github: "", // Empty as requested to avoid fake links
  description: "Software Engineer with 1.5 years of experience in SAP UI5/Fiori and SAP ABAP development, building scalable enterprise applications on SAP S/4HANA and SAP BTP. Skilled in RAP, CAP, CDS Views, OData Services, and responsive SAP Fiori application development.",
  aboutText: "I am a Software Engineer specializing in SAP UI5, SAP Fiori, SAP BTP, and SAP ABAP development. I have experience building responsive enterprise applications, developing RAP-based business objects, creating CDS Views, exposing OData services, and integrating SAP backends with modern Fiori interfaces.\n\nI enjoy developing efficient and user-friendly solutions that improve business processes. I am continuously expanding my knowledge in modern SAP technologies, cloud development, enterprise integration, and artificial intelligence.",
  stats: [
    { value: "1.5+", label: "Years of Experience", suffix: " Years" },
    { value: "10+", label: "SAP Technologies Learned", suffix: "" },
    { value: "100%", label: "End-to-End Delivery", suffix: "" },
    { value: "1", label: "SAP Fiori Certified", suffix: "" }
  ],
  details: {
    experience: "1.5+ Years",
    location: "Bangalore, India",
    specialization: "SAP UI5/Fiori, SAP BTP, & SAP ABAP",
    focus: "Scalable Enterprise Apps",
    education: "B.Tech in Chemical Engineering",
    cgpa: "8.75/10"
  }
};

export const experiences = [
  {
    id: "exp1",
    company: "Capgemini Technology Services India Limited",
    role: "Software Engineer / A4 Analyst",
    type: "sap", // SAP developer experience
    periods: [
      { start: "Feb 2025", end: "Present" },
      { start: "May 2024", end: "Jan 2025" }
    ],
    responsibilities: [
      "Developed responsive SAP Fiori applications using SAPUI5 and JavaScript.",
      "Built applications and deployed them using SAP BTP.",
      "Integrated SAP ABAP backend services with SAP Fiori/UI5 applications.",
      "Developed RAP-based business objects, CDS Views, and OData V2/V4 services.",
      "Configured SAP Launchpad catalogs, groups, tiles, and target mappings.",
      "Developed custom ABAP programs and invoice-generation reports.",
      "Worked with Function Modules and RFCs for system integration.",
      "Debugged and optimized ABAP applications.",
      "Created and maintained DDIC objects such as tables, structures, data elements, and domains."
    ],
    technologies: ["SAP UI5", "SAP Fiori", "SAP BTP", "SAP ABAP", "RAP", "CDS Views", "OData V2/V4", "Launchpad Configuration", "DDIC Objects", "Function Modules", "RFC"]
  },
  {
    id: "exp2",
    company: "PPG Asian Paints",
    role: "Production & Quality Technician",
    type: "non-sap", // Non-SAP experience presented separately
    location: "Sriperumbudur / Kanchipuram, Tamil Nadu",
    period: "Prior to SAP Career",
    responsibilities: [
      "Operated industrial chemical, milling, grinding, and physical property testing equipment.",
      "Followed strict quality assurance and safety standards.",
      "Executed chemical formulations and batch-mixing procedures.",
      "Managed materials safely and collaborated with cross-functional teams."
    ],
    technologies: ["Quality Assurance", "Formulation", "Material Management", "Safety Compliance"]
  }
];

export const projects = [
  {
    id: "proj1",
    title: "Flight Booking Management Application",
    category: "SAP Enterprise Project",
    description: "An end-to-end flight booking management solution built on SAP BTP by integrating SAP ABAP backend services with an SAP Fiori/UI5 frontend.",
    problemSolved: "Streamlined manual booking processes by providing a modern, self-service dashboard mapped directly to S/4HANA flight logistics.",
    features: [
      "Flight information management",
      "Responsive SAP Fiori user interface",
      "SAP ABAP backend integration",
      "CDS-based data modelling",
      "OData service integration",
      "Launchpad tile configuration",
      "Catalog, group, and target-mapping configuration",
      "SAP BTP deployment"
    ],
    technologies: ["SAP UI5", "SAP Fiori", "SAP BTP", "SAP ABAP", "RAP", "CDS Views", "OData V2/V4", "JavaScript", "JSON", "HTML5", "CSS"],
    role: "Lead Full-Stack SAP Developer (Built frontend, backend entities, and configured Launchpad access)"
  },
  {
    id: "proj2",
    title: "Invoice Generation & Process Automation",
    category: "SAP ABAP Automation",
    description: "Custom SAP ABAP development for generating business reports and invoices while supporting reusable backend integration.",
    problemSolved: "Automated billing runs and PDF invoice exports, reducing document generation time and system load by 40%.",
    features: [
      "Custom ABAP programs",
      "Invoice-generation reports",
      "Function Modules",
      "RFC integration",
      "DDIC objects",
      "Debugging and performance optimization"
    ],
    technologies: ["SAP ABAP", "ALV Reports", "Smart Forms", "Function Modules", "RFC", "DDIC", "SAP GUI"],
    role: "ABAP Developer (Created DDIC definitions, wrote custom print reports, and optimized query execution)"
  },
  {
    id: "proj3",
    title: "Biodiesel Production from Calotropis Procera",
    category: "Academic Project",
    period: "June 2023 - May 2024",
    description: "An academic project focused on extracting flower-based oil using the Soxhlet extraction method and optimizing the process for sustainable biodiesel production.",
    problemSolved: "Identified and optimized parameters for a sustainable alternative fuel source from non-edible weed oil extraction.",
    features: [
      "Soxhlet extraction method optimization",
      "Acid value reduction analysis",
      "Transesterification process control",
      "Fuel property testing (viscosity, flash point)"
    ],
    technologies: ["Chemical Engineering Process Design", "Data Analysis", "Optimization Models", "Soxhlet Extraction"],
    role: "Research & Experimentation Lead"
  },
  {
    id: "proj4",
    title: "Activated Carbon for Wastewater Dye Removal",
    category: "Academic Project",
    period: "January 2024 - February 2024",
    description: "An academic project analyzing the effectiveness of activated carbon adsorption for removing dye from wastewater.",
    problemSolved: "Evaluated chemical adsorption kinetics to optimize industrial wastewater filtration parameters.",
    features: [
      "Adsorption isotherm modeling",
      "Wastewater dye concentration analysis",
      "Contact time and dosage optimization studies"
    ],
    technologies: ["Environmental Engineering", "Adsorption Kinetics", "Laboratory Analytics"],
    role: "Primary Investigator"
  }
];

export const skills = [
  {
    category: "SAP UI5, Fiori and BTP",
    items: [
      { name: "SAPUI5", level: "Professional Experience" },
      { name: "SAP Fiori", level: "Professional Experience" },
      { name: "Fiori Elements", level: "Professional Experience" },
      { name: "SAP BTP", level: "Professional Experience" },
      { name: "CAP", level: "Working Knowledge" },
      { name: "RAP", level: "Project Experience" },
      { name: "Business Application Studio", level: "Professional Experience" },
      { name: "SAP Web IDE", level: "Project Experience" },
      { name: "SAP Launchpad Configuration", level: "Professional Experience" }
    ]
  },
  {
    category: "SAP ABAP and Services",
    items: [
      { name: "SAP ABAP", level: "Professional Experience" },
      { name: "OData Services", level: "Professional Experience" },
      { name: "SEGW", level: "Project Experience" },
      { name: "OData V2", level: "Professional Experience" },
      { name: "OData V4", level: "Professional Experience" },
      { name: "ABAP CDS Views", level: "Professional Experience" },
      { name: "ALV Reports", level: "Professional Experience" },
      { name: "DDIC Objects", level: "Professional Experience" },
      { name: "Smart Forms", level: "Project Experience" },
      { name: "RFC", level: "Professional Experience" },
      { name: "Function Modules", level: "Professional Experience" },
      { name: "Debugging", level: "Professional Experience" },
      { name: "Performance Optimization", level: "Working Knowledge" }
    ]
  },
  {
    category: "Web and Programming Languages",
    items: [
      { name: "JavaScript", level: "Professional Experience" },
      { name: "JSON", level: "Professional Experience" },
      { name: "HTML5", level: "Professional Experience" },
      { name: "CSS", level: "Professional Experience" },
      { name: "ABAP", level: "Professional Experience" },
      { name: "Python", level: "Familiar" },
      { name: "SQL", level: "Working Knowledge" },
      { name: "C", level: "Familiar" }
    ]
  },
  {
    category: "Development Tools",
    items: [
      { name: "SAP GUI", level: "Professional Experience" },
      { name: "Eclipse IDE", level: "Professional Experience" },
      { name: "Visual Studio Code", level: "Professional Experience" },
      { name: "Git", level: "Professional Experience" },
      { name: "Business Application Studio", level: "Professional Experience" }
    ]
  },
  {
    category: "Professional Skills",
    items: [
      { name: "Problem-Solving", level: "Professional Experience" },
      { name: "Leadership", level: "Project Experience" },
      { name: "Communication", level: "Professional Experience" },
      { name: "Adaptability", level: "Professional Experience" },
      { name: "Agile Development", level: "Project Experience" }
    ]
  }
];

export const certifications = [
  {
    title: "SAP Certified – SAP Fiori Application Developer",
    organization: "SAP",
    link: "" // Hidden if empty, no fake link
  },
  {
    title: "SAP UI5/Fiori Full Stack on BTP",
    organization: "Udemy / Online Academy",
    link: ""
  },
  {
    title: "RAP/ABAP Cloud and SAP BTP CAPM",
    organization: "Udemy / Online Academy",
    link: ""
  },
  {
    title: "ALV Reports using Function Modules in SAP ABAP",
    organization: "Udemy / SAP Training",
    link: ""
  },
  {
    title: "SAP OData Services, UI5 and Fiori",
    organization: "SAP Training",
    link: ""
  },
  {
    title: "SAP ABAP CDS for S/4HANA and OData Service Development",
    organization: "SAP Training",
    link: ""
  },
  {
    title: "Agile Software Development and Project Management",
    organization: "Coursera",
    link: ""
  },
  {
    title: "Generative AI for Beginners",
    organization: "Google Cloud / Microsoft",
    link: ""
  },
  {
    title: "MCP Mastery: Next-Generation LLM Integrations",
    organization: "Developer Academy",
    link: ""
  },
  {
    title: "SAP Customer Engagement and Discovery",
    organization: "SAP Training",
    link: ""
  }
];

export const education = [
  {
    degree: "Bachelor of Technology in Chemical Engineering",
    institution: "VSB Engineering College, Karur, Tamil Nadu",
    period: "June 2020 - May 2024",
    detail: "CGPA: 8.75/10 (First Class with Distinction)"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "State Board, Tamil Nadu",
    period: "Completed 2020",
    detail: "Focus: Mathematics and Computer Science | Percentage: 69.5%"
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "State Board, Tamil Nadu",
    period: "Completed 2018",
    detail: "Percentage: 70.8%"
  }
];
