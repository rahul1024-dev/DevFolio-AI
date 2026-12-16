import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
import CareerQuestion from "../models/CareerQuestion.js";

dotenv.config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// =========================================================
// DEVFOLIO-AI QUESTION BANK CONFIGURATION
// =========================================================

const INTERVIEW_TYPES = [
  "HR",
  "Technical",
  "Role-Specific",
  "Behavioral",
  "Managerial",
  "Group Discussion",
];

const EXPERIENCE_LEVELS = [
  "fresher",
  "experienced professional",
];

const QUESTIONS_PER_ROLE_EXPERIENCE = 25;

// Exact distribution required by the Question Bank audit:
// HR = 5, every other interview type = 4.
const TARGET_DISTRIBUTION = {
  HR: 5,
  Technical: 4,
  "Role-Specific": 4,
  Behavioral: 4,
  Managerial: 4,
  "Group Discussion": 4,
};

const EXPECTED_ROLE_COUNT = 30;

const EXPECTED_TOTAL =
  EXPECTED_ROLE_COUNT *
  EXPERIENCE_LEVELS.length *
  QUESTIONS_PER_ROLE_EXPERIENCE;

// When an old active bank contains duplicate/generic questions,
// this script archives the old active official-role records
// and creates a fresh active bank of exactly 1500 questions.
//
// Nothing is deleted from MongoDB.
const AUTO_REBUILD_DUPLICATE_BANK = true;

// =========================================================
// OFFICIAL DEVFOLIO-AI ROLES
// =========================================================

const ROLE_PROFILES = {
  "Software Developer": {
    domain: "software development",
    skills:
      "programming, data structures, algorithms, APIs, debugging, software design, and testing",
    tools:
      "Git, REST APIs, databases, IDEs, testing tools, and deployment platforms",
    responsibility:
      "designing, developing, debugging, testing, and maintaining software applications",
    challenge:
      "turning requirements into reliable, maintainable, and scalable software",
  },

  "Frontend Developer": {
    domain: "frontend development",
    skills:
      "HTML, CSS, JavaScript, React, responsive design, accessibility, browser fundamentals, and performance",
    tools:
      "React, browser developer tools, Git, npm, API clients, and frontend testing tools",
    responsibility:
      "building responsive, accessible, performant, and user-friendly web interfaces",
    challenge:
      "balancing usability, accessibility, performance, maintainability, and visual requirements",
  },

  "Backend Developer": {
    domain: "backend development",
    skills:
      "server-side programming, APIs, databases, authentication, authorization, security, and debugging",
    tools:
      "Node.js, REST APIs, databases, Git, API testing tools, and monitoring tools",
    responsibility:
      "building APIs, business logic, integrations, data access, and reliable server-side services",
    challenge:
      "creating secure, reliable, performant, and scalable backend services",
  },

  "Full Stack Developer": {
    domain: "full stack development",
    skills:
      "frontend, backend, APIs, databases, authentication, deployment, and debugging",
    tools:
      "React, Node.js, REST APIs, databases, Git, API testing tools, and deployment platforms",
    responsibility:
      "building and maintaining features across frontend, backend, and data layers",
    challenge:
      "maintaining consistency, reliability, security, and performance across the complete application stack",
  },

  "QA / Testing": {
    domain: "software quality assurance",
    skills:
      "test planning, functional testing, regression testing, API testing, defect reporting, and automation fundamentals",
    tools:
      "test management tools, API clients, browser developer tools, automation frameworks, and defect trackers",
    responsibility:
      "verifying software quality and identifying important defects before release",
    challenge:
      "achieving meaningful test coverage while prioritizing the highest-risk areas",
  },

  "DevOps Engineer": {
    domain: "DevOps and cloud operations",
    skills:
      "CI/CD, Linux, containers, networking, monitoring, automation, infrastructure, and deployment",
    tools:
      "Git, Docker, CI/CD platforms, Linux, cloud services, and monitoring tools",
    responsibility:
      "automating software delivery and maintaining reliable deployment infrastructure",
    challenge:
      "improving delivery speed and reliability while controlling operational risk",
  },

  "AI Engineer": {
    domain: "artificial intelligence",
    skills:
      "machine learning, AI APIs, prompt engineering, model evaluation, data handling, and deployment",
    tools:
      "Python, AI APIs, machine-learning libraries, vector databases, Git, and development tools",
    responsibility:
      "building and integrating AI-powered features into software products",
    challenge:
      "making AI systems useful, reliable, measurable, and safe",
  },

  "Cybersecurity Engineer": {
    domain: "cybersecurity engineering",
    skills:
      "network security, secure coding, authentication, authorization, vulnerability management, and monitoring",
    tools:
      "security scanners, logs, SIEM tools, network tools, and version control",
    responsibility:
      "designing, implementing, and maintaining technical security controls",
    challenge:
      "protecting systems while preserving legitimate access and usability",
  },

  "Cybersecurity Analyst": {
    domain: "cybersecurity analysis",
    skills:
      "threat analysis, incident investigation, log analysis, vulnerability assessment, and security monitoring",
    tools:
      "SIEM platforms, log management tools, network tools, and vulnerability scanners",
    responsibility:
      "monitoring systems and investigating potential security incidents",
    challenge:
      "separating genuine threats from normal or misleading security events",
  },

  "Cloud Engineer": {
    domain: "cloud engineering",
    skills:
      "cloud infrastructure, networking, storage, IAM, monitoring, automation, and reliability",
    tools:
      "AWS, Azure, Google Cloud, infrastructure tools, Git, and monitoring platforms",
    responsibility:
      "deploying, maintaining, and improving reliable cloud infrastructure",
    challenge:
      "balancing reliability, security, performance, and cloud cost",
  },

  "Cloud Architect": {
    domain: "cloud architecture",
    skills:
      "distributed systems, cloud networking, security, scalability, resilience, and architecture design",
    tools:
      "major cloud platforms, architecture tools, monitoring systems, and infrastructure-as-code tools",
    responsibility:
      "designing cloud architectures that satisfy technical and business requirements",
    challenge:
      "making architectural decisions that remain reliable and scalable as usage grows",
  },

  "Data Analyst": {
    domain: "data analysis",
    skills:
      "SQL, Excel, data cleaning, statistics, visualization, reporting, and business analysis",
    tools:
      "SQL, Excel, Power BI or Tableau, Python, dashboards, and spreadsheets",
    responsibility:
      "turning raw data into useful insights for decision-making",
    challenge:
      "ensuring that analysis is accurate, relevant, explainable, and useful",
  },

  "Business Analyst": {
    domain: "business analysis",
    skills:
      "requirements gathering, process analysis, documentation, stakeholder communication, and problem solving",
    tools:
      "Excel, documentation tools, process diagrams, project management tools, and collaboration platforms",
    responsibility:
      "connecting business needs with practical system and process requirements",
    challenge:
      "translating different stakeholder expectations into clear and actionable requirements",
  },

  "Business Development Executive": {
    domain: "business development",
    skills:
      "lead generation, communication, relationship building, market research, negotiation, and follow-up",
    tools:
      "CRM systems, email, spreadsheets, research tools, and presentation software",
    responsibility:
      "identifying opportunities and developing relationships with prospects and partners",
    challenge:
      "creating sustainable business opportunities while understanding customer needs",
  },

  "Data Scientist": {
    domain: "data science",
    skills:
      "Python, statistics, machine learning, data analysis, experimentation, and model evaluation",
    tools:
      "Python, SQL, Jupyter, machine-learning libraries, and visualization tools",
    responsibility:
      "using data and statistical methods to solve business and technical problems",
    challenge:
      "building models that are technically sound and useful in practice",
  },

  "Product Analyst": {
    domain: "product analytics",
    skills:
      "SQL, metrics, experimentation, user behavior analysis, dashboards, and product thinking",
    tools:
      "SQL, analytics platforms, dashboards, spreadsheets, and visualization tools",
    responsibility:
      "using product data to understand user behavior and product performance",
    challenge:
      "turning product data into actionable decisions",
  },

  "Data Engineer": {
    domain: "data engineering",
    skills:
      "SQL, data pipelines, databases, ETL, distributed processing, and data modeling",
    tools:
      "SQL, Python, Spark, cloud data services, and orchestration tools",
    responsibility:
      "building reliable pipelines and systems for collecting and preparing data",
    challenge:
      "maintaining reliable and scalable data pipelines as data volume grows",
  },

  "Machine Learning Engineer": {
    domain: "machine learning engineering",
    skills:
      "Python, machine learning, model deployment, APIs, data pipelines, monitoring, and evaluation",
    tools:
      "Python, ML libraries, cloud platforms, model-serving tools, Git, and monitoring systems",
    responsibility:
      "turning machine-learning models into reliable production systems",
    challenge:
      "maintaining model quality, latency, reliability, and operational stability",
  },

  "Embedded Engineer": {
    domain: "embedded systems",
    skills:
      "C/C++, microcontrollers, UART, SPI, I2C, interrupts, timers, RTOS concepts, and debugging",
    tools:
      "microcontrollers, oscilloscopes, logic analyzers, IDEs, and development boards",
    responsibility:
      "developing firmware and software for resource-constrained hardware systems",
    challenge:
      "meeting memory, timing, power, and hardware constraints while maintaining reliability",
  },

  "Electronics Engineer": {
    domain: "electronics engineering",
    skills:
      "analog and digital electronics, circuits, microcontrollers, sensors, PCB concepts, and debugging",
    tools:
      "multimeters, oscilloscopes, simulation tools, PCBs, and microcontroller boards",
    responsibility:
      "designing, testing, and troubleshooting electronic systems",
    challenge:
      "identifying faults and ensuring reliable circuit operation",
  },

  "Electrical Engineer": {
    domain: "electrical engineering",
    skills:
      "electrical circuits, machines, power systems, measurements, protection, and safety",
    tools:
      "electrical testing instruments, simulation tools, meters, and engineering documentation",
    responsibility:
      "designing, testing, and maintaining electrical systems",
    challenge:
      "ensuring safe, efficient, and reliable electrical operation",
  },

  "VLSI Engineer": {
    domain: "VLSI and semiconductor design",
    skills:
      "digital design, Verilog, CMOS concepts, RTL, timing, synthesis, and verification",
    tools:
      "HDL tools, simulators, synthesis tools, and verification environments",
    responsibility:
      "designing or verifying digital hardware at the integrated-circuit level",
    challenge:
      "meeting functional, timing, area, power, and verification requirements",
  },

  "Robotics Engineer": {
    domain: "robotics",
    skills:
      "embedded systems, sensors, actuators, control systems, programming, and robotics concepts",
    tools:
      "microcontrollers, sensors, development boards, simulation tools, and robotics frameworks",
    responsibility:
      "integrating software, electronics, sensors, controls, and mechanical systems",
    challenge:
      "making physical systems respond reliably to changing conditions",
  },

  "HR / Recruiter": {
    domain: "human resources and recruitment",
    skills:
      "sourcing, screening, communication, interviewing, candidate coordination, employee relations, and documentation",
    tools:
      "ATS platforms, spreadsheets, HR systems, email, calendars, and communication tools",
    responsibility:
      "supporting hiring and people-related processes",
    challenge:
      "balancing candidate experience, business requirements, compliance, and hiring timelines",
  },

  "Marketing Executive": {
    domain: "marketing",
    skills:
      "market research, digital marketing, communication, campaign planning, content coordination, and analytics",
    tools:
      "social media platforms, analytics tools, spreadsheets, CRM tools, and presentation software",
    responsibility:
      "supporting campaigns and activities that improve awareness and customer engagement",
    challenge:
      "connecting marketing activities with measurable business outcomes",
  },

  "Project Coordinator": {
    domain: "project coordination",
    skills:
      "planning, communication, documentation, tracking, scheduling, reporting, and stakeholder coordination",
    tools:
      "project management tools, spreadsheets, calendars, and documentation platforms",
    responsibility:
      "coordinating tasks, timelines, communication, and project documentation",
    challenge:
      "keeping multiple contributors aligned with project goals and deadlines",
  },

  "Operations Executive": {
    domain: "business operations",
    skills:
      "process management, coordination, reporting, documentation, problem solving, and communication",
    tools:
      "Excel, ERP or business systems, reporting tools, email, and documentation tools",
    responsibility:
      "supporting efficient day-to-day business operations",
    challenge:
      "maintaining consistent processes while handling changing operational needs",
  },

  "Product Manager": {
    domain: "product management",
    skills:
      "product discovery, prioritization, user research, metrics, communication, experimentation, and roadmap planning",
    tools:
      "product analytics, roadmapping tools, documentation tools, and project management platforms",
    responsibility:
      "defining product priorities and coordinating teams toward product outcomes",
    challenge:
      "balancing user needs, technical constraints, business goals, and delivery timelines",
  },

  "Sustainability / Environmental Specialist": {
    domain: "sustainability and environmental management",
    skills:
      "environmental assessment, sustainability reporting, resource efficiency, compliance, and data analysis",
    tools:
      "spreadsheets, reporting platforms, environmental assessment tools, and documentation systems",
    responsibility:
      "supporting environmental performance and sustainability initiatives",
    challenge:
      "turning sustainability objectives into measurable operational improvements",
  },

  "Renewable Energy Engineer": {
    domain: "renewable energy engineering",
    skills:
      "solar and wind systems, electrical fundamentals, energy assessment, system design, and measurements",
    tools:
      "engineering simulation tools, electrical instruments, spreadsheets, and energy monitoring systems",
    responsibility:
      "designing, evaluating, and improving renewable energy systems",
    challenge:
      "optimizing energy output while considering cost, reliability, and site conditions",
  },
};

// =========================================================
// EXPERIENCE CONTEXT
// =========================================================
// =========================================================
// ROLE-SPECIFIC QUESTION FOCUS
// =========================================================

const ROLE_QUESTION_FOCUS = {
  "Software Developer": [
    "data structures and algorithms",
    "API design",
    "debugging",
    "database interaction",
    "modular software design",
    "software testing",
    "version control",
    "code maintainability",
  ],

  "Frontend Developer": [
    "React component architecture",
    "JavaScript asynchronous programming",
    "state management",
    "API integration",
    "responsive design",
    "accessibility",
    "browser debugging",
    "frontend performance",
  ],

  "Backend Developer": [
    "REST API design",
    "database design",
    "authentication and authorization",
    "error handling",
    "backend scalability",
    "API security",
    "logging and monitoring",
    "service integration",
  ],

  "Full Stack Developer": [
    "frontend and backend integration",
    "API contracts",
    "database flow",
    "authentication",
    "end-to-end debugging",
    "deployment",
    "application performance",
    "full-stack maintainability",
  ],

  "QA / Testing": [
    "test-case design",
    "risk-based testing",
    "regression testing",
    "API and integration testing",
    "defect root-cause analysis",
    "test automation",
    "boundary and negative testing",
    "release quality",
  ],

  "DevOps Engineer": [
    "CI/CD pipelines",
    "containerization",
    "Linux administration",
    "deployment automation",
    "cloud infrastructure",
    "monitoring",
    "incident response",
    "rollback strategies",
  ],

  "AI Engineer": [
    "AI system integration",
    "prompt design",
    "AI output evaluation",
    "AI architecture",
    "data preparation",
    "latency and cost optimization",
    "AI safety",
    "production monitoring",
  ],

  "Cybersecurity Engineer": [
    "secure system architecture",
    "authentication and authorization",
    "network security",
    "vulnerability management",
    "secure coding",
    "security monitoring",
    "least-privilege access",
    "incident prevention",
  ],

  "Cybersecurity Analyst": [
    "SIEM alerts",
    "security log analysis",
    "threat detection",
    "incident triage",
    "vulnerability assessment",
    "network analysis",
    "false-positive investigation",
    "incident documentation",
  ],

  "Cloud Engineer": [
    "cloud infrastructure deployment",
    "IAM",
    "cloud networking",
    "storage and backup",
    "cloud monitoring",
    "infrastructure automation",
    "reliability",
    "cloud cost management",
  ],

  "Cloud Architect": [
    "scalable cloud architecture",
    "high availability",
    "resilient infrastructure",
    "cloud networking",
    "cloud security",
    "distributed systems",
    "disaster recovery",
    "cloud cost optimization",
  ],

  "Data Analyst": [
    "SQL analysis",
    "data cleaning",
    "business metrics",
    "dashboard development",
    "statistical analysis",
    "data visualization",
    "stakeholder reporting",
    "data-driven decision making",
  ],

  "Business Analyst": [
    "requirements gathering",
    "stakeholder interviews",
    "process mapping",
    "requirements documentation",
    "acceptance criteria",
    "gap analysis",
    "requirement prioritization",
    "stakeholder alignment",
  ],

  "Business Development Executive": [
    "lead generation",
    "lead qualification",
    "customer discovery",
    "CRM management",
    "sales follow-up",
    "relationship building",
    "negotiation",
    "business opportunities",
  ],

  "Data Scientist": [
    "feature engineering",
    "statistical modeling",
    "model selection",
    "model evaluation",
    "data quality",
    "experimentation",
    "model interpretability",
    "business impact",
  ],

  "Product Analyst": [
    "product metrics",
    "user behavior analysis",
    "conversion funnels",
    "retention analysis",
    "A/B testing",
    "product adoption",
    "product dashboards",
    "product decisions",
  ],

  "Data Engineer": [
    "ETL and ELT pipelines",
    "data quality",
    "data modeling",
    "pipeline reliability",
    "batch processing",
    "stream processing",
    "SQL optimization",
    "data orchestration",
  ],

  "ML Engineer": [
    "machine-learning deployment",
    "ML pipelines",
    "model serving",
    "feature pipelines",
    "model monitoring",
    "inference performance",
    "model versioning",
    "ML system reliability",
  ],

  "Embedded Engineer": [
    "microcontroller programming",
    "interrupt handling",
    "UART, SPI and I2C",
    "RTOS concepts",
    "memory management",
    "real-time systems",
    "hardware debugging",
    "embedded power optimization",
  ],

  "Electronics Engineer": [
    "analog circuits",
    "digital circuits",
    "sensor interfacing",
    "microcontrollers",
    "PCB design",
    "signal measurement",
    "electronic components",
    "hardware debugging",
  ],

  "Electrical Engineer": [
    "electrical circuits",
    "power systems",
    "electrical machines",
    "protection systems",
    "electrical measurements",
    "energy efficiency",
    "electrical safety",
    "fault diagnosis",
  ],

  "VLSI Engineer": [
    "RTL design",
    "Verilog",
    "timing analysis",
    "logic synthesis",
    "design verification",
    "CMOS concepts",
    "area and power optimization",
    "design-for-verification",
  ],

  "Robotics Engineer": [
    "robot sensors",
    "actuators",
    "embedded systems",
    "robot navigation",
    "control systems",
    "real-time processing",
    "hardware-software integration",
    "robot troubleshooting",
  ],

  "HR / Recruiter": [
    "candidate sourcing",
    "candidate screening",
    "interview coordination",
    "candidate communication",
    "ATS usage",
    "candidate experience",
    "recruitment pipeline",
    "recruitment metrics",
  ],

  "Marketing": [
    "campaign planning",
    "digital marketing",
    "market research",
    "content performance",
    "social media analytics",
    "customer segmentation",
    "marketing metrics",
    "brand development",
  ],

  "Project Coordinator": [
    "project scheduling",
    "task tracking",
    "stakeholder communication",
    "meeting coordination",
    "project documentation",
    "dependency management",
    "deadline tracking",
    "project status reporting",
  ],

  "Operations": [
    "process efficiency",
    "operational reporting",
    "workflow management",
    "process documentation",
    "issue resolution",
    "resource coordination",
    "process standardization",
    "operations metrics",
  ],

  "Product Manager": [
    "product discovery",
    "feature prioritization",
    "user research",
    "product metrics",
    "roadmap planning",
    "stakeholder management",
    "product experimentation",
    "product-market needs",
  ],

  "Sustainability": [
    "environmental impact assessment",
    "sustainability reporting",
    "resource efficiency",
    "compliance",
    "waste reduction",
    "energy efficiency",
    "sustainability metrics",
    "environmental risk",
  ],

  "Renewable Energy": [
    "solar energy systems",
    "wind energy systems",
    "energy assessment",
    "energy conversion",
    "system efficiency",
    "electrical measurements",
    "site conditions",
    "renewable-system reliability",
  ],
};


// =========================================================
// EXPERIENCE-SPECIFIC FOCUS
// =========================================================

const EXPERIENCE_QUESTION_FOCUS = {
  fresher: [
    "fundamentals",
    "project or classroom knowledge",
    "learning a new workflow",
    "handling a first assignment",
    "asking for guidance",
    "building confidence",
    "learning from feedback",
    "avoiding beginner mistakes",
  ],

  "experienced professional": [
    "production constraints",
    "stakeholder expectations",
    "measurable outcomes",
    "risk management",
    "scaling",
    "technical and business trade-offs",
    "mentoring",
    "process improvement",
  ],
};


// =========================================================
// INTERVIEW-TYPE ANGLES
// =========================================================

const INTERVIEW_TYPE_ANGLES = {
  HR: [
    "motivation and fit",
    "self-awareness",
    "learning ability",
    "communication",
    "adaptability",
    "professional expectations",
  ],

  Technical: [
    "technical concepts",
    "implementation",
    "debugging",
    "performance",
    "reliability",
    "security",
    "testing",
    "technical trade-offs",
  ],

  "Role-Specific": [
    "role responsibilities",
    "execution",
    "decision making",
    "quality",
    "problem solving",
    "process improvement",
    "stakeholder interaction",
    "success metrics",
  ],

  Behavioral: [
    "real work or project experience",
    "decision making",
    "teamwork",
    "conflict handling",
    "learning from mistakes",
    "initiative",
    "receiving feedback",
    "adaptability",
  ],

  Managerial: [
    "prioritization",
    "delegation",
    "risk management",
    "stakeholder alignment",
    "resource management",
    "decision making",
    "accountability",
    "team development",
  ],

  "Group Discussion": [
    "different viewpoints",
    "business impact",
    "technology and society",
    "workplace implications",
    "career impact",
    "innovation",
    "risks and opportunities",
    "long-term effects",
  ],
};


// =========================================================
// DETERMINISTIC FOCUS SELECTION
// =========================================================

function getQuestionFocus({
  role,
  experienceLevel,
  interviewType,
  category = "",
}) {
  const roleFocus = ROLE_QUESTION_FOCUS[role] || [
    "role responsibilities",
    "problem solving",
    "communication",
    "quality",
    "learning",
    "decision making",
    "professional workflow",
    "continuous improvement",
  ];

  const experienceFocus =
    EXPERIENCE_QUESTION_FOCUS[experienceLevel] ||
    EXPERIENCE_QUESTION_FOCUS.fresher;

  const typeFocus =
    INTERVIEW_TYPE_ANGLES[interviewType] ||
    INTERVIEW_TYPE_ANGLES["Role-Specific"];

  const roleIndex = stableHash(
    `${role}|${experienceLevel}|${interviewType}|${category}|role`
  ) % roleFocus.length;

  const experienceIndex = stableHash(
    `${role}|${experienceLevel}|${interviewType}|${category}|experience`
  ) % experienceFocus.length;

  const typeIndex = stableHash(
    `${role}|${experienceLevel}|${interviewType}|${category}|type`
  ) % typeFocus.length;

  return {
    roleFocus: roleFocus[roleIndex],
    experienceFocus: experienceFocus[experienceIndex],
    typeFocus: typeFocus[typeIndex],
  };
}


// =========================================================
// MAKE THE GENERATED QUESTION MORE ROLE-SPECIFIC
// =========================================================

function enrichQuestionWithRoleFocus({
  question,
  role,
  profile,
  experienceLevel,
  interviewType,
  category,
}) {
  const focus = getQuestionFocus({
    role,
    experienceLevel,
    interviewType,
    category,
  });

  const profileDomain =
    profile?.domain ||
    profile?.specialization ||
    role.toLowerCase();

  const clean = (value) =>
    String(value || "")
      .trim()
      .replace(/\s+/g, " ")
      .replace(/\s+([?.!,])/g, "$1");

  const baseQuestion = clean(question);

  let addition = "";

  if (interviewType === "Technical") {
    addition =
      ` Consider how ${clean(focus.roleFocus)} applies to ` +
      `${clean(profileDomain)}, and explain your approach to ` +
      `${clean(focus.typeFocus)}.`;
  } else if (interviewType === "Role-Specific") {
    addition =
      ` Relate your answer to ${clean(focus.roleFocus)} and ` +
      `explain how you would handle ${clean(focus.experienceFocus)}.`;
  } else if (interviewType === "Behavioral") {
    addition =
      ` Use a relevant example that demonstrates how you handled ` +
      `${clean(focus.roleFocus)}.`;
  } else if (interviewType === "Managerial") {
    addition =
      ` Explain how you would approach ${clean(focus.roleFocus)} ` +
      `while considering ${clean(focus.experienceFocus)}.`;
  } else if (interviewType === "Group Discussion") {
    addition =
      ` Discuss this from the perspective of ${clean(focus.roleFocus)} ` +
      `and consider ${clean(focus.typeFocus)}.`;
  } else {
    addition =
      ` Relate your answer to ${clean(focus.roleFocus)} and explain ` +
      `how you would approach it at your current career stage.`;
  }

  return `${baseQuestion}${addition}`;
}

// =========================================================
// QUESTION-TEXT DIVERSIFICATION
// =========================================================

function experiencePhrase(experienceLevel) {
  const ctx = getExperienceContext(experienceLevel);

  return experienceLevel === "fresher"
    ? `while starting your career as a ${ctx.label}`
    : `when answering from the perspective of ${ctx.label}`;
}

function careerStagePhrase(experienceLevel) {
  return experienceLevel === "fresher"
    ? "as someone entering the profession"
    : "as someone with prior professional experience";
}

// =========================================================
// REFERENCE POINT BUILDER
// =========================================================

function buildReferencePoints({
  question,
  interviewType,
  category,
  keyPoints = [],
}) {
  const cleaned = Array.isArray(keyPoints)
    ? keyPoints
        .map((point) => String(point || "").trim())
        .filter(Boolean)
        .slice(0, 6)
    : [];

  const type = String(interviewType || "").toLowerCase();
  const cat = String(category || "").trim();

  const prefixByType = {
    hr: "Think about motivation, fit, self-awareness, and personal evidence.",

    technical:
      "Think about the underlying concept, practical use, assumptions, and trade-offs.",

    "role-specific":
      "Think about the actual responsibilities, decisions, and outcomes of the role.",

    behavioral:
      "Think of one specific real example and explain what you did and learned.",

    managerial:
      "Think about priorities, people, risk, communication, ownership, and outcomes.",

    "group discussion":
      "Consider multiple viewpoints, support your reasoning, and explain trade-offs fairly.",
  };

  const prefix =
    prefixByType[type] ||
    "Think about the main requirement, your reasoning, and a practical example.";

  const referencePoints = [];

  if (cat) {
    referencePoints.push(
      `Focus on the ${cat.toLowerCase()} aspect of the question.`
    );
  } else {
    referencePoints.push(prefix);
  }

  for (const point of cleaned) {
    referencePoints.push(`Consider: ${point}`);
  }

  if (referencePoints.length < 4) {
    referencePoints.push(prefix);
  }

  if (referencePoints.length < 4 && question) {
    referencePoints.push(
      `Make sure your answer directly addresses the question about ${String(
        question
      )
        .replace(/^Group Discussion Topic:\s*/i, "")
        .trim()}`
    );
  }

  return [...new Set(referencePoints)].slice(0, 6);
}

// =========================================================
// GUARANTEE EXPERIENCE-SPECIFIC QUESTION TEXT
// =========================================================

function addExperienceSpecificQuestionContext({
  question,
  profile,
  experienceLevel,
  interviewType,
}) {
  const domain =
    profile?.domain ||
    profile?.specialization ||
    "the field";

  const suffixByType = {
    HR:
      experienceLevel === "fresher"
        ? "Use an example from your studies, internship, projects, or other practical experience."
        : "Use an example from your professional experience and mention the outcome.",

    Technical:
      experienceLevel === "fresher"
        ? "Support your answer with concepts or practical work you have learned."
        : "Support your answer with relevant professional experience or technical decisions.",

    "Role-Specific":
      experienceLevel === "fresher"
        ? "Explain how you would apply this as someone entering the profession."
        : "Explain how you would apply this using your prior professional experience.",

    Behavioral:
      experienceLevel === "fresher"
        ? "Use a relevant example from your studies, internship, projects, or volunteering."
        : "Use a relevant professional example and describe the outcome.",

    Managerial:
      experienceLevel === "fresher"
        ? "Focus on how you would approach this while developing your professional responsibilities."
        : "Focus on how you would approach this using your previous professional experience.",

    "Group Discussion":
      experienceLevel === "fresher"
        ? `Consider the perspective of someone entering ${domain}.`
        : `Consider the perspective of someone already working in ${domain}.`,
  };

  const suffix =
    suffixByType[interviewType] ||
    (experienceLevel === "fresher"
      ? "Answer from the perspective of someone entering the profession."
      : "Answer using relevant professional experience.");

  const baseQuestion = String(question || "")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+([?.!,])/g, "$1");

  return `${baseQuestion} ${suffix}`.trim();
}
// =========================================================
// BASE DOCUMENT BUILDER
// =========================================================

function makeQuestion({
  role,
  profile,
  experienceLevel,
  interviewType,
  category,
  difficulty,
  question,
  sampleAnswer,
  explanation,
  keyPoints,
  referencePoints = [],
  tags = [],
}) {
  const normalizedRefs = Array.isArray(referencePoints)
    ? referencePoints
        .map((point) => String(point || "").trim())
        .filter(Boolean)
        .slice(0, 6)
    : [];

  const generatedReferencePoints =
    normalizedRefs.length >= 4
      ? normalizedRefs
      : buildReferencePoints({
          question,
          interviewType,
          category,
          keyPoints,
        });

  return {
    role,
    experienceLevel,
    interviewType,
    category,
    difficulty,
    question,
    referencePoints: generatedReferencePoints,
    sampleAnswer,
    explanation,
    keyPoints,
    tags: [
      role.toLowerCase(),
      profile.domain.toLowerCase(),
      interviewType.toLowerCase(),
      experienceLevel,
      ...tags,
    ],
    isActive: true,
    version: 2,
  };
}

// =========================================================
// QUESTION LIBRARY
// =========================================================

const QUESTION_LIBRARY = {
  HR: [
    ({ role, profile, experienceLevel }) => {
      const ctx = getExperienceContext(experienceLevel);

      return {
        category: "Strengths",
        difficulty: "Easy",

        question: `What strengths would help you perform effectively as a ${role} while working in ${profile.domain}?`,

        sampleAnswer: `The strengths I would bring to a ${role} position include willingness to learn, structured problem solving, communication, and attention to quality. For this role, I would especially focus on ${profile.skills}. I would connect those strengths to ${profile.responsibility}. ${ctx.delivery}`,

        explanation:
          "This evaluates whether the candidate can connect personal strengths with the actual requirements of the role.",

        keyPoints: [
          "Choose strengths relevant to the role.",
          "Support them with evidence.",
          "Connect strengths to responsibilities.",
          "Avoid unrelated qualities.",
        ],

        tags: ["strengths", "role-fit"],
      };
    },

    ({ role, profile, experienceLevel }) => {
      const ctx = getExperienceContext(experienceLevel);

      return {
        category: "Self-Awareness",
        difficulty: "Medium",

        question: `What is one professional weakness you are actively improving, and how are you addressing it as ${careerStagePhrase(
          experienceLevel
        )} in a ${role} role?`,

        sampleAnswer: `One area I am improving is becoming more efficient when handling unfamiliar tasks. I address this by breaking work into smaller parts, asking focused questions, learning the required concepts, and reviewing the result carefully. My relevant evidence can come from ${ctx.evidence}.`,

        explanation:
          "A useful weakness answer should demonstrate self-awareness and a concrete improvement plan rather than presenting a disguised strength.",

        keyPoints: [
          "Choose a genuine but manageable weakness.",
          "Explain the action taken.",
          "Show progress.",
          "Avoid blaming other people.",
        ],

        tags: ["weakness", "self-awareness"],
      };
    },

    ({ role, profile, experienceLevel }) => ({
      category: "Learning Ability",
      difficulty: "Medium",

      question: `How would you approach learning a new skill or tool required for a ${role} position at your current career stage?`,

      sampleAnswer: `I would first understand why the skill or tool is needed and what outcome the team expects. Then I would learn the core concepts, use reliable documentation or examples, practice with a small task, and apply the knowledge to a practical problem in ${profile.domain}. I would ask for feedback and improve based on the result.`,

      explanation:
        "This evaluates learning method, adaptability, and practical application.",

      keyPoints: [
        "Understand the purpose first.",
        "Learn the fundamentals.",
        "Practice with a small task.",
        "Apply learning to real work.",
        "Seek feedback.",
      ],

      tags: ["learning", "adaptability"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Work Pressure",
      difficulty: "Medium",

      question: `How would you handle a period of high workload while working as a ${role}, especially ${experiencePhrase(
        experienceLevel
      )}?`,

      sampleAnswer: `I would separate urgent work from work that can be scheduled later. I would identify deadlines, dependencies, risks, and expected outcomes, then create a practical order of execution. I would communicate early when priorities conflict and maintain the necessary quality checks for ${profile.domain}.`,

      explanation:
        "This tests organization, communication, prioritization, and quality awareness under pressure.",

      keyPoints: [
        "Clarify priorities.",
        "Consider deadlines and dependencies.",
        "Communicate risks early.",
        "Maintain quality.",
      ],

      tags: ["pressure", "workload"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Career Motivation",
      difficulty: "Medium",

      question: `What would keep you motivated in a ${role} position as ${careerStagePhrase(
        experienceLevel
      )} in ${profile.domain}?`,

      sampleAnswer: `I would be motivated by meaningful work, opportunities to solve problems, continuous learning, and the chance to see the impact of my contribution. In a ${role} position, I would value opportunities to improve my understanding of ${profile.domain} and gradually take on more responsibility.`,

      explanation:
        "This helps the interviewer understand what types of work and growth opportunities are important to the candidate.",

      keyPoints: [
        "Mention meaningful work.",
        "Show interest in continuous learning.",
        "Connect motivation to the role.",
        "Include growth and feedback.",
      ],

      tags: ["motivation", "career-growth"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Communication",
      difficulty: "Medium",

      question: `How would you communicate a problem to your manager when working as a ${role} and dealing with ${profile.domain} responsibilities?`,

      sampleAnswer: `I would communicate the problem early and focus on facts. I would explain what happened, the current impact, what I have already checked or tried, the likely risk, and what support or decision I need. The details would reflect my current career stage and the responsibilities of the ${role} position.`,

      explanation:
        "This evaluates professional communication, ownership, and escalation judgment.",

      keyPoints: [
        "Communicate early.",
        "Explain facts and impact.",
        "Mention actions already taken.",
        "Clearly state the support or decision needed.",
      ],

      tags: ["communication", "escalation"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Adaptability",
      difficulty: "Medium",

      question: `How would you react if your responsibilities changed after joining a ${role} position, given your level of experience in ${profile.domain}?`,

      sampleAnswer: `I would first understand why the responsibilities changed and what the new expectations are. I would identify which skills I already have, which ones I need to develop, and any changed priorities or deadlines. I would create a short learning and execution plan and communicate risks early.`,

      explanation:
        "This tests flexibility while checking whether the candidate seeks clarity before acting.",

      keyPoints: [
        "Understand the reason for change.",
        "Clarify new expectations.",
        "Identify skill gaps.",
        "Create a learning plan.",
        "Communicate risks.",
      ],

      tags: ["adaptability", "change"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Professionalism",
      difficulty: "Medium",

      question: `What does professional ownership mean to you in a ${role} role at your current career stage?`,

      sampleAnswer: `Professional ownership means understanding expectations, completing work responsibly, communicating progress and risks, validating the result, and following through when issues appear. It does not mean solving every problem alone; it means taking responsibility for what I control, asking for help when needed, and keeping the work connected to ${profile.responsibility}.`,

      explanation:
        "This evaluates accountability, follow-through, and understanding of professional responsibility.",

      keyPoints: [
        "Understand expectations.",
        "Take responsibility.",
        "Communicate progress and risks.",
        "Ask for help when needed.",
        "Follow through.",
      ],

      tags: ["ownership", "professionalism"],
    }),
  ],

  Technical: [
    ({ role, profile, experienceLevel }) => ({
      category: "Core Concepts",
      difficulty: "Medium",

      question: `How would you explain one important technical concept used in ${profile.domain} to someone new to the ${role} role, from the perspective of ${careerStagePhrase(
        experienceLevel
      )}?`,

      sampleAnswer: `I would choose a concept that is fundamental to the work and explain it in simple terms before discussing implementation details. I would give a small practical example, explain when it is useful, what problem it solves, and what common mistakes to avoid. This connects theory with the responsibilities of a ${role}.`,

      explanation:
        "This checks conceptual understanding and the ability to communicate technical ideas clearly.",

      keyPoints: [
        "Choose a fundamental concept.",
        "Explain it simply.",
        "Give a practical example.",
        "Explain when it is useful.",
        "Mention common mistakes.",
      ],

      tags: ["technical-concepts", "communication"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Performance",
      difficulty: "Medium",

      question: `What steps would you take to improve the performance of a ${role} solution in ${profile.domain}, given your current level of experience?`,

      sampleAnswer: `I would measure the current performance first, identify the actual bottleneck, inspect the relevant data or behavior, and make one targeted improvement at a time. After each change I would measure the impact and verify that functionality remains correct.`,

      explanation:
        "This tests evidence-based performance optimization instead of premature optimization.",

      keyPoints: [
        "Measure before changing.",
        "Find the actual bottleneck.",
        "Make targeted changes.",
        "Measure again.",
        "Protect correctness while optimizing.",
      ],

      tags: ["performance", "optimization"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Reliability",
      difficulty: "Hard",

      question: `How would you design a ${role} solution in ${profile.domain} so that it remains reliable when something unexpected happens, especially ${experiencePhrase(
        experienceLevel
      )}?`,

      sampleAnswer: `I would identify likely failure points and their impact. Depending on the system, I would add validation, error handling, retries where appropriate, monitoring, logging, safe fallbacks, and recovery procedures. I would also test failure scenarios rather than validating only the normal path.`,

      explanation:
        "This evaluates resilience thinking and the ability to design for failure.",

      keyPoints: [
        "Identify failure points.",
        "Assess impact.",
        "Add appropriate safeguards.",
        "Monitor failures.",
        "Test abnormal conditions.",
      ],

      tags: ["reliability", "resilience"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Security",
      difficulty: "Hard",

      question: `What security considerations should be kept in mind when building or operating a ${role} solution in ${profile.domain}?`,

      sampleAnswer: `I would consider authentication, authorization, input validation, least-privilege access, sensitive-data protection, secure dependencies or components, logging, and safe error handling. The exact controls would depend on the architecture, exposure, and data involved.`,

      explanation:
        "This tests whether security is treated as part of engineering quality rather than an afterthought.",

      keyPoints: [
        "Consider the threat surface.",
        "Protect sensitive data.",
        "Use appropriate access controls.",
        "Validate inputs.",
        "Monitor security-relevant events.",
      ],

      tags: ["security", "secure-design"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Testing",
      difficulty: "Medium",

      question: `How would you decide what needs to be tested first in a ${role} project involving ${profile.domain} work at your current experience level?`,

      sampleAnswer: `I would prioritize testing based on risk, business impact, complexity, frequency of use, and likelihood of failure. Critical workflows and high-risk changes should receive attention first, followed by broader regression or supporting tests.`,

      explanation:
        "This evaluates risk-based testing and practical prioritization.",

      keyPoints: [
        "Assess risk and impact.",
        "Prioritize critical workflows.",
        "Consider complexity and change scope.",
        "Expand coverage according to need.",
      ],

      tags: ["testing", "risk-based-testing"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Tool Selection",
      difficulty: "Medium",

      question: `How would you choose between two tools that could both solve the same problem in a ${role} role, considering the needs of ${profile.domain}?`,

      sampleAnswer: `I would compare the tools against actual requirements rather than choosing only by popularity. I would consider capabilities, team familiarity, integration, reliability, security, maintenance, cost, learning effort, and fit with the existing system or process.`,

      explanation:
        "This tests structured technical decision-making and awareness of trade-offs.",

      keyPoints: [
        "Start with requirements.",
        "Compare measurable factors.",
        "Consider team and system fit.",
        "Think about long-term maintenance.",
      ],

      tags: ["tools", "decision-making"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Debugging",
      difficulty: "Medium",

      question: `A ${role} solution in ${profile.domain} works in one environment but fails in another. How would you investigate the difference at your current experience level?`,

      sampleAnswer: `I would compare the environments systematically. I would check configuration, versions, dependencies, environment variables, permissions, network access, input data, recent changes, and logs. I would isolate the difference and then verify the fix across both environments.`,

      explanation:
        "This evaluates structured debugging across environments.",

      keyPoints: [
        "Compare environments systematically.",
        "Check configuration and dependencies.",
        "Review evidence such as logs.",
        "Isolate the difference.",
        "Verify across environments.",
      ],

      tags: ["debugging", "environment-issues"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Trade-offs",
      difficulty: "Hard",

      question: `Describe a technical trade-off you would expect to face in ${profile.domain} while working as a ${role}, and explain how your experience level would affect the decision process.`,

      sampleAnswer: `A common trade-off is between speed and quality, simplicity and flexibility, cost and performance, or short-term delivery and long-term maintainability. I would understand the requirement, identify what matters most, assess risk, choose the best contextual option, and document the reasoning.`,

      explanation:
        "This tests technical judgment rather than memorized definitions.",

      keyPoints: [
        "Identify competing priorities.",
        "Assess context and constraints.",
        "Consider risks.",
        "Explain the decision clearly.",
        "Document important trade-offs.",
      ],

      tags: ["trade-offs", "technical-judgment"],
    }),
  ],

  "Role-Specific": [
    ({ role, profile, experienceLevel }) => ({
      category: "First-Month Plan",
      difficulty: "Medium",

      question: `What would you focus on during your first month in a ${role} position, considering that you are ${careerStagePhrase(
        experienceLevel
      )} in ${profile.domain}?`,

      sampleAnswer: `I would understand the team's goals, responsibilities, processes, tools, and expectations. I would review documentation, understand how quality is measured, and complete smaller tasks to build context. I would pay particular attention to ${profile.responsibility}.`,

      explanation:
        "This evaluates practical onboarding thinking and awareness of role expectations.",

      keyPoints: [
        "Understand goals and expectations.",
        "Learn the team's process.",
        "Study existing documentation.",
        "Start with manageable tasks.",
        "Build context before major changes.",
      ],

      tags: ["onboarding", "first-month"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Success Metrics",
      difficulty: "Medium",

      question: `What signals or metrics would help you know that you are performing well as a ${role}, and how would you use them at your current experience level?`,

      sampleAnswer: `I would look at the quality of deliverables, reliability, timeliness, error or defect levels, stakeholder feedback, and impact on team objectives. For a ${role}, I would also consider measures connected to ${profile.responsibility}.`,

      explanation:
        "This checks whether the candidate thinks in terms of measurable outcomes and continuous improvement.",

      keyPoints: [
        "Choose role-relevant signals.",
        "Include quality and reliability.",
        "Consider stakeholder feedback.",
        "Connect measures to outcomes.",
      ],

      tags: ["metrics", "performance"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Daily Work",
      difficulty: "Medium",

      question: `What do you think a typical day could look like for a ${role} working in ${profile.domain} at your current career stage?`,

      sampleAnswer: `A typical day would combine planned work with communication and problem solving. I would review priorities, work on ${profile.responsibility}, coordinate with relevant people, validate results, handle unexpected issues, and document important information.`,

      explanation:
        "This checks whether the candidate has a realistic understanding of the job rather than an overly narrow view of the role.",

      keyPoints: [
        "Mention core responsibilities.",
        "Include collaboration.",
        "Include validation or quality.",
        "Allow for unexpected issues.",
      ],

      tags: ["daily-work", "role-understanding"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Problem Ownership",
      difficulty: "Hard",

      question: `A problem involving ${profile.domain} falls between two teams and neither clearly owns it. How would you handle it as a ${role}?`,

      sampleAnswer: `I would focus first on resolving the user or business impact rather than debating ownership. I would gather facts, identify dependencies, contact the appropriate people, and help establish the next action. I would document the issue and follow through until ownership is clear.`,

      explanation:
        "This tests ownership, collaboration, and practical problem solving across team boundaries.",

      keyPoints: [
        "Focus on impact.",
        "Gather facts.",
        "Identify dependencies.",
        "Coordinate with the right people.",
        "Follow through.",
      ],

      tags: ["ownership", "cross-team"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Quality Standards",
      difficulty: "Medium",

      question: `What does high-quality work mean in a ${role} position when you are working on ${profile.domain} responsibilities?`,

      sampleAnswer: `High-quality work should satisfy the actual requirement and remain reliable, understandable, maintainable, and useful. Depending on the role, that may include correct functionality, useful documentation, appropriate testing, clear communication, and measurable outcomes.`,

      explanation:
        "This evaluates whether the candidate understands quality as more than simply completing a task.",

      keyPoints: [
        "Meet the actual requirement.",
        "Protect reliability.",
        "Use appropriate validation.",
        "Consider maintainability.",
        "Connect quality to role-specific challenges.",
      ],

      tags: ["quality", "standards"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Ambiguous Requirements",
      difficulty: "Hard",

      question: `What would you do if you were given an unclear requirement for a ${role} task involving ${profile.domain}?`,

      sampleAnswer: `I would identify what is clear and list the missing decisions or details. Then I would ask focused questions, confirm assumptions, and restate the expected outcome in my own words. Where appropriate, I would propose a practical option rather than asking for clarification without context.`,

      explanation:
        "This tests requirement clarity, communication, and prevention of avoidable rework.",

      keyPoints: [
        "Identify the ambiguity.",
        "Ask focused questions.",
        "Confirm assumptions.",
        "Restate the expected result.",
        "Reduce rework.",
      ],

      tags: ["requirements", "clarity"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Process Improvement",
      difficulty: "Hard",

      question: `What is one process you would look to improve after becoming comfortable in a ${role} position, and why would that improvement matter in ${profile.domain}?`,

      sampleAnswer: `I would look for repeated delays, errors, manual effort, unclear ownership, or unnecessary rework. I would collect evidence, propose a focused improvement, test it on a small scale, measure the result, and expand it only if the benefit is clear.`,

      explanation:
        "This evaluates continuous improvement and evidence-based decision making.",

      keyPoints: [
        "Observe before changing.",
        "Find a measurable problem.",
        "Propose a focused improvement.",
        "Pilot the change.",
        "Measure the outcome.",
      ],

      tags: ["process-improvement", "continuous-improvement"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Role Challenge",
      difficulty: "Hard",

      question: `What do you think is one of the hardest parts of succeeding as a ${role} in ${profile.domain}, and how does that challenge differ by career stage?`,

      sampleAnswer: `A difficult part is balancing multiple expectations while delivering reliable work. That can involve changing priorities, constraints, communication gaps, and incomplete information. I would handle it by clarifying priorities, using evidence, communicating risks early, and continuously improving my understanding of ${profile.domain}.`,

      explanation:
        "This checks whether the candidate recognizes realistic challenges and has a practical response.",

      keyPoints: [
        "Identify a realistic challenge.",
        "Explain why it is difficult.",
        "Show a practical response.",
        "Connect it to the role.",
      ],

      tags: ["role-challenge", "problem-solving"],
    }),
  ],

  Behavioral: [
    ({ role, profile, experienceLevel }) => ({
      category: "Receiving Feedback",
      difficulty: "Medium",

      question: `Tell me about a time you received feedback that changed how you approached your work, and explain how that learning would help you as a ${role} ${
        experienceLevel === "fresher" ? "entering" : "working in"
      } ${profile.domain}.`,

      sampleAnswer: `I would describe the situation, the feedback I received, how I responded, what I changed, and what improved. The example can come from ${
        getExperienceContext(experienceLevel).evidence
      }.`,

      explanation:
        "This evaluates coachability, maturity, and ability to turn feedback into improvement.",

      keyPoints: [
        "Explain the situation.",
        "Show how you received the feedback.",
        "Describe the action taken.",
        "Explain the learning.",
      ],

      tags: ["feedback", "coachability"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Disagreement",
      difficulty: "Medium",

      question: `Tell me about a time you disagreed with someone about how a task should be handled, and relate the experience to collaboration in a ${role} position in ${profile.domain}.`,

      sampleAnswer: `I would explain the different viewpoints, focus on the actual goal, listen to the other person's reasoning, explain my concerns, and work toward a practical solution. I would support the final decision professionally even when my preferred approach was not chosen.`,

      explanation:
        "This tests collaboration, respectful disagreement, and focus on outcomes.",

      keyPoints: [
        "Stay respectful.",
        "Understand the other viewpoint.",
        "Use evidence.",
        "Focus on the common goal.",
        "Support the final decision.",
      ],

      tags: ["disagreement", "collaboration"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Deadlines",
      difficulty: "Medium",

      question: `Tell me about a time you had to complete important work under a tight deadline, and explain what it taught you about working as a ${role} in ${profile.domain}.`,

      sampleAnswer: `I would explain how I identified the essential outcome, broke the work into smaller tasks, prioritized the highest-impact items, communicated risks early, and maintained critical quality checks.`,

      explanation:
        "This evaluates prioritization, time management, communication, and quality awareness.",

      keyPoints: [
        "Clarify the essential outcome.",
        "Prioritize the highest-impact tasks.",
        "Communicate risks.",
        "Protect critical quality checks.",
      ],

      tags: ["deadlines", "time-management"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Initiative",
      difficulty: "Medium",

      question: `Tell me about a time you noticed a problem and acted before someone asked you to fix it, and explain how that initiative would transfer to a ${role} position in ${profile.domain}.`,

      sampleAnswer: `I would describe the problem, why it mattered, what I did, who I communicated with, and how I verified the result. Initiative is valuable when it is combined with judgment, ownership, and communication.`,

      explanation:
        "This tests initiative while ensuring the candidate understands that initiative should remain responsible and collaborative.",

      keyPoints: [
        "Identify the problem.",
        "Explain why it mattered.",
        "Take appropriate action.",
        "Communicate.",
        "Verify the result.",
      ],

      tags: ["initiative", "ownership"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Ambiguity",
      difficulty: "Hard",

      question: `Tell me about a situation where you had to make progress without having all the information you wanted, and explain what you learned about judgment in ${profile.domain} as a ${role}.`,

      sampleAnswer: `I would explain what information was missing, separate facts from assumptions, take the lowest-risk next step, communicate uncertainty, and adjust when more information became available.`,

      explanation:
        "This evaluates judgment, adaptability, and risk management under uncertainty.",

      keyPoints: [
        "Identify what is unknown.",
        "Separate facts from assumptions.",
        "Take a low-risk next step.",
        "Communicate uncertainty.",
        "Stay open to adjustment.",
      ],

      tags: ["ambiguity", "judgment"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Helping Others",
      difficulty: "Easy",

      question: `Tell me about a time you helped someone else succeed on a task, and explain what that experience means for teamwork in a ${role} position in ${profile.domain}.`,

      sampleAnswer: `I would explain what the person needed, how I helped, and the final result. The goal would be to provide useful guidance, information, review, or support without unnecessarily taking over the other person's work.`,

      explanation:
        "This evaluates collaboration, communication, and willingness to support teammates.",

      keyPoints: [
        "Explain the person's need.",
        "Describe your contribution.",
        "Avoid unnecessary takeover.",
        "Show the result.",
      ],

      tags: ["teamwork", "support"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Learning from Failure",
      difficulty: "Medium",

      question: `Describe a situation where something did not go according to plan and how you responded, then connect the lesson to becoming effective as a ${role} in ${profile.domain}.`,

      sampleAnswer: `I would explain the original plan, what changed or failed, how I responded, what I could control, and what I changed afterward. A useful example should show learning rather than simply describing the setback.`,

      explanation:
        "This tests resilience, accountability, and learning from setbacks.",

      keyPoints: [
        "Explain the original plan.",
        "Describe what changed.",
        "Focus on your response.",
        "Explain the lesson.",
        "Show what changed afterward.",
      ],

      tags: ["failure", "resilience"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Conflict Management",
      difficulty: "Hard",

      question: `Tell me about a time you had to resolve a conflict while working toward an important goal, and explain how the experience applies to ${role} work in ${profile.domain}.`,

      sampleAnswer: `I would understand the source of the conflict and the interests involved. I would keep the discussion focused on facts, requirements, and the shared goal, identify practical options, agree on the next step, and rebuild effective communication afterward.`,

      explanation:
        "This evaluates conflict resolution, communication, emotional discipline, and goal orientation.",

      keyPoints: [
        "Understand the root issue.",
        "Keep discussion factual.",
        "Focus on the shared objective.",
        "Agree on practical next steps.",
        "Repair collaboration afterward.",
      ],

      tags: ["conflict", "teamwork"],
    }),
  ],

  Managerial: [
    ({ role, profile, experienceLevel }) => ({
      category: "Prioritization",
      difficulty: "Medium",

      question: `You have three important tasks for a ${role} position in ${profile.domain} and all appear urgent. How would you decide what to do first at your current career stage?`,

      sampleAnswer: `I would compare business impact, deadline, dependencies, risk, and effort rather than treating every task as equally urgent. I would communicate the ordering and trade-offs to relevant people so expectations remain clear.`,

      explanation:
        "This tests structured prioritization and communication when multiple tasks compete for attention.",

      keyPoints: [
        "Compare impact.",
        "Check deadlines and dependencies.",
        "Assess risk.",
        "Communicate the priority order.",
      ],

      tags: ["prioritization", "decision-making"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Delegation",
      difficulty: "Medium",

      question: `How would you decide what to handle yourself and what to delegate in a ${role} team working on ${profile.domain}, given that you are ${getExperienceContext(
        experienceLevel
      ).label}?`,

      sampleAnswer: `I would consider task importance, required expertise, deadlines, team capacity, and development opportunities. I would assign ownership clearly, define the expected outcome, provide context and support, and follow up without micromanaging.`,

      explanation:
        "This evaluates delegation judgment, team capacity awareness, and accountability.",

      keyPoints: [
        "Consider importance and expertise.",
        "Check team capacity.",
        "Define clear ownership.",
        "Provide context and support.",
        "Follow up without micromanaging.",
      ],

      tags: ["delegation", "team-management"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Risk Escalation",
      difficulty: "Hard",

      question: `When should a problem be escalated to a manager or stakeholder in a ${role} environment involving ${profile.domain}, especially at your current experience level?`,

      sampleAnswer: `I would escalate when the issue exceeds my authority or expertise, creates significant risk, affects a major deadline, blocks others, or requires a decision I cannot make independently. Before escalating I would gather facts, explain impact, and identify the support needed.`,

      explanation:
        "This tests escalation judgment and avoids both late escalation and unnecessary escalation.",

      keyPoints: [
        "Assess impact and authority.",
        "Recognize blockers.",
        "Gather evidence first.",
        "Clearly explain what support is needed.",
      ],

      tags: ["escalation", "risk"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Mentoring",
      difficulty: "Medium",

      question: `How would you help a less experienced teammate become effective in a ${role} role within ${profile.domain}, from the perspective of ${careerStagePhrase(
        experienceLevel
      )}?`,

      sampleAnswer: `I would understand what they already know and where they struggle. I would explain the expected outcome, provide context, demonstrate the approach when useful, give them ownership to practice, review the result, and provide specific feedback.`,

      explanation:
        "This evaluates coaching mindset, communication, and team development.",

      keyPoints: [
        "Assess their current level.",
        "Explain context and expectations.",
        "Let them practice.",
        "Give specific feedback.",
        "Build independence.",
      ],

      tags: ["mentoring", "coaching"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Resource Constraints",
      difficulty: "Hard",

      question: `How would you manage a ${role} project in ${profile.domain} when the available time or resources are lower than originally planned at your current career stage?`,

      sampleAnswer: `I would identify what is essential to the outcome and what can be postponed, simplified, or removed. I would review dependencies and risks, propose a revised plan, and communicate trade-offs before the deadline is affected.`,

      explanation:
        "This tests prioritization, resource planning, and transparent decision making.",

      keyPoints: [
        "Protect the essential outcome.",
        "Review scope and dependencies.",
        "Communicate trade-offs.",
        "Create a revised plan.",
      ],

      tags: ["resources", "scope-management"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Stakeholder Alignment",
      difficulty: "Hard",

      question: `How would you align stakeholders who have different expectations about a ${role} deliverable connected to ${profile.domain}?`,

      sampleAnswer: `I would understand the goals behind each expectation, compare requirements, identify the conflict, and present options with their impact on scope, time, quality, cost, or risk. I would guide the group toward an agreed priority and document the final expectation.`,

      explanation:
        "This evaluates stakeholder communication, trade-off analysis, and alignment.",

      keyPoints: [
        "Understand the underlying goals.",
        "Identify conflicts.",
        "Explain trade-offs.",
        "Reach an agreed priority.",
        "Document the decision.",
      ],

      tags: ["stakeholders", "alignment"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Decision Making",
      difficulty: "Hard",

      question: `How would you make an important decision in a ${role} role in ${profile.domain} when the available information is incomplete?`,

      sampleAnswer: `I would separate facts from assumptions and identify what additional information would materially change the decision. If waiting were more risky than acting, I would choose a reversible or lower-risk option, document assumptions, monitor the result, and update the decision when evidence changes.`,

      explanation:
        "This evaluates judgment, risk awareness, and decision making under uncertainty.",

      keyPoints: [
        "Separate facts from assumptions.",
        "Identify missing critical information.",
        "Prefer lower-risk or reversible options.",
        "Monitor the outcome.",
        "Be willing to update the decision.",
      ],

      tags: ["decision-making", "uncertainty"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Accountability",
      difficulty: "Medium",

      question: `What would you do when a ${role} team misses an important commitment affecting ${profile.domain} work, and how would your approach change with your career stage?`,

      sampleAnswer: `I would understand why the commitment was missed, assess the current impact, communicate transparently, and establish the next realistic plan. Then I would identify the underlying process, estimation, dependency, or communication issue and address it.`,

      explanation:
        "This evaluates accountability, recovery planning, and learning from team-level issues.",

      keyPoints: [
        "Understand the cause.",
        "Assess the current impact.",
        "Communicate transparently.",
        "Create a recovery plan.",
        "Fix the underlying process issue.",
      ],

      tags: ["accountability", "recovery"],
    }),
  ],

  "Group Discussion": [
    ({ role, profile, experienceLevel }) => ({
      category: "Technology and Work",
      difficulty: "Medium",

      question: `Group Discussion Topic: In ${profile.domain}, will automation change jobs more than it eliminates them, and what should ${getExperienceContext(
        experienceLevel
      ).audience} do to adapt?`,

      sampleAnswer: `Automation can reduce repetitive tasks while creating new responsibilities and changing existing roles. The impact differs across industries and job types. A practical response is to combine automation with continuous learning while considering productivity, job redesign, and new skill requirements.`,

      explanation:
        "A good group discussion response should present a balanced position, support it with reasons, and acknowledge another viewpoint.",

      keyPoints: [
        "Discuss job creation and job displacement.",
        "Consider the role domain.",
        "Mention reskilling.",
        "Acknowledge multiple viewpoints.",
      ],

      tags: ["gd", "automation", "future-of-work"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Artificial Intelligence",
      difficulty: "Medium",

      question: `Group Discussion Topic: Should companies adopt AI tools as quickly as possible in ${profile.domain}, and what should ${getExperienceContext(
        experienceLevel
      ).audience} consider before adoption?`,

      sampleAnswer: `Companies should evaluate AI based on the problem it is intended to solve. Faster adoption can create productivity benefits, but organizations should also consider accuracy, security, privacy, cost, integration, training, and governance. Controlled trials can help validate benefits before broad rollout.`,

      explanation:
        "This tests balanced reasoning about technology adoption and business value.",

      keyPoints: [
        "Focus on the actual business problem.",
        "Discuss benefits and risks.",
        "Consider security and privacy.",
        "Use controlled trials where appropriate.",
        "Scale based on evidence.",
      ],

      tags: ["gd", "ai", "technology-adoption"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Workplace Model",
      difficulty: "Medium",

      question: `Group Discussion Topic: For teams working in ${profile.domain}, is remote work more effective than office work, and how might the answer differ for ${getExperienceContext(
        experienceLevel
      ).audience}?`,

      sampleAnswer: `The effectiveness of remote or office work depends on task type, team structure, communication needs, and individual circumstances. Remote work can offer flexibility, while office work may support spontaneous collaboration for some teams. The decision should consider measurable outcomes and communication quality.`,

      explanation:
        "A strong discussion response should recognize that different work contexts create different trade-offs.",

      keyPoints: [
        "Discuss benefits of both models.",
        "Consider the type of work.",
        "Consider communication and collaboration.",
        "Focus on measurable outcomes.",
      ],

      tags: ["gd", "remote-work", "hybrid-work"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Customer Value",
      difficulty: "Medium",

      question: `Group Discussion Topic: In ${profile.domain}, should companies prioritize customer needs over internal technical preferences, and how should ${getExperienceContext(
        experienceLevel
      ).audience} evaluate the trade-off?`,

      sampleAnswer: `Customer needs should strongly influence decisions, but technical considerations still matter because security, reliability, maintainability, cost, and scalability affect long-term customer experience. A balanced decision makes those trade-offs explicit.`,

      explanation:
        "This tests the ability to balance business, customer, and technical considerations.",

      keyPoints: [
        "Start with customer value.",
        "Recognize technical constraints.",
        "Discuss long-term consequences.",
        "Explain trade-offs.",
      ],

      tags: ["gd", "customer-value", "trade-offs"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Career Development",
      difficulty: "Easy",

      question: `Group Discussion Topic: Is specialization better than being a generalist early in a career in ${profile.domain}, especially for ${getExperienceContext(
        experienceLevel
      ).audience}?`,

      sampleAnswer: `Both approaches can be useful. Specialization builds depth while broader exposure improves adaptability and cross-functional understanding. A practical approach is to build strong fundamentals in one useful area while developing enough awareness of related skills to collaborate effectively.`,

      explanation:
        "This encourages balanced thinking and discussion of career-development trade-offs.",

      keyPoints: [
        "Explain the value of depth.",
        "Explain the value of breadth.",
        "Discuss career stage.",
        "Suggest a practical balance.",
      ],

      tags: ["gd", "career-growth", "specialization"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Quality and Delivery",
      difficulty: "Medium",

      question: `Group Discussion Topic: In ${profile.domain}, is fast delivery more important than perfect quality, and what should ${getExperienceContext(
        experienceLevel
      ).audience} prioritize?`,

      sampleAnswer: `Fast delivery can be valuable, but repeatedly sacrificing quality can create defects, rework, security problems, or long-term cost. A practical approach is to define an acceptable quality standard, identify high-risk areas, release manageable increments, and improve through feedback.`,

      explanation:
        "This tests balanced reasoning about speed, quality, risk, and delivery.",

      keyPoints: [
        "Discuss speed and quality.",
        "Explain the cost of poor quality.",
        "Consider risk.",
        "Use incremental delivery where appropriate.",
      ],

      tags: ["gd", "quality", "delivery"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Continuous Learning",
      difficulty: "Easy",

      question: `Group Discussion Topic: How important is continuous learning for ${getExperienceContext(
        experienceLevel
      ).audience} working in ${profile.domain}?`,

      sampleAnswer: `Continuous learning matters because tools, customer expectations, processes, and technology change over time. Professionals should maintain strong fundamentals, learn relevant methods, and apply them to real problems rather than collecting tools only for their own sake.`,

      explanation:
        "The response should connect continuous learning with practical improvement rather than learning for its own sake.",

      keyPoints: [
        "Maintain strong fundamentals.",
        "Learn relevant new methods.",
        "Apply learning to real problems.",
        "Focus on practical value.",
      ],

      tags: ["gd", "continuous-learning"],
    }),

    ({ role, profile, experienceLevel }) => ({
      category: "Innovation",
      difficulty: "Medium",

      question: `Group Discussion Topic: Should organizations prioritize innovation even when an existing ${role} process already works in ${profile.domain}, and how should ${getExperienceContext(
        experienceLevel
      ).audience} judge the change?`,

      sampleAnswer: `Innovation should be driven by a meaningful opportunity rather than change for its own sake. An existing process may still have opportunities to improve efficiency, quality, customer experience, or scalability. A responsible approach is to define the problem, test the improvement, compare the result, and adopt it when evidence shows a meaningful benefit.`,

      explanation:
        "This tests practical innovation and the ability to distinguish useful change from unnecessary change.",

      keyPoints: [
        "Do not innovate without a purpose.",
        "Identify the actual opportunity.",
        "Use experimentation.",
        "Compare with the existing process.",
        "Adopt changes based on evidence.",
      ],

      tags: ["gd", "innovation", "process-improvement"],
    }),
  ],
};

// =========================================================
// DETERMINISTIC ROTATION HELPERS
// =========================================================

function stableHash(input) {
  let hash = 0;
  const text = String(input || "");

  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }

  return hash;
}

function getRotatedTemplateIndices({
  totalTemplates,
  count,
  role,
  experienceLevel,
  interviewType,
}) {
  if (count > totalTemplates) {
    throw new Error(
      `Not enough templates for ${interviewType}: need ${count}, found ${totalTemplates}`
    );
  }

  const offset =
    stableHash(`${role}|${experienceLevel}|${interviewType}`) %
    totalTemplates;

  const indexes = [];

  for (
    let step = 0;
    step < totalTemplates && indexes.length < count;
    step++
  ) {
    indexes.push((offset + step) % totalTemplates);
  }

  return indexes;
}

// =========================================================
// BUILD ONE QUESTION FROM A TEMPLATE
// =========================================================
//
// IMPORTANT:
// This function contains the fix for the duplicate problem.
//
// The generated template question is first passed through
// addExperienceSpecificQuestionContext().
//
// The resulting uniqueQuestion is then stored in the database.
//
// =========================================================
function buildQuestionFromTemplate({
  template,
  role,
  profile,
  experienceLevel,
  interviewType,
  category,
}) {
  const result = template({
    role,
    profile,
    experienceLevel,
  });

  const focusedQuestion = enrichQuestionWithRoleFocus({
    question: result.question,
    role,
    profile,
    experienceLevel,
    interviewType,
    category: category || result.category,
  });

  const uniqueQuestion = addExperienceSpecificQuestionContext({
    question: focusedQuestion,
    profile,
    experienceLevel,
    interviewType,
  });

  return makeQuestion({
    role,
    profile,
    experienceLevel,
    interviewType,

    // Take these directly from the QUESTION_LIBRARY template
    category: category || result.category,
    difficulty: result.difficulty,

    question: uniqueQuestion,
    referencePoints: result.referencePoints,
    sampleAnswer: result.sampleAnswer,
    explanation: result.explanation,
    keyPoints: result.keyPoints,
    tags: result.tags,
  });
}

// =========================================================
// VALIDATION HELPERS
// =========================================================

function normalizeQuestionText(question) {
  return String(question || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function getOfficialRoles() {
  const roles = Object.keys(ROLE_PROFILES);

  if (roles.length !== EXPECTED_ROLE_COUNT) {
    throw new Error(
      `Expected exactly ${EXPECTED_ROLE_COUNT} official roles, found ${roles.length}`
    );
  }

  return roles;
}

function getExpectedTypeDistribution() {
  return {
    ...TARGET_DISTRIBUTION,
  };
}

function groupKey(question) {
  return `${question.role}|||${question.experienceLevel}`;
}

function hasUsableReferencePoints(question) {
  return (
    Array.isArray(question.referencePoints) &&
    question.referencePoints
      .map((point) => String(point || "").trim())
      .filter(Boolean).length >= 4
  );
}

// =========================================================
// ANALYZE CURRENT ACTIVE BANK
// =========================================================

function analyzeActiveBank(questions, officialRoles) {
  const officialSet = new Set(officialRoles);

  const officialQuestions = questions.filter((question) =>
    officialSet.has(question.role)
  );

  const normalizedQuestionMap = new Map();

  for (const question of officialQuestions) {
    const normalized = normalizeQuestionText(question.question);

    if (!normalized) {
      continue;
    }

    if (!normalizedQuestionMap.has(normalized)) {
      normalizedQuestionMap.set(normalized, []);
    }

    normalizedQuestionMap.get(normalized).push(question);
  }

  const duplicateGroups = [...normalizedQuestionMap.values()].filter(
    (group) => group.length > 1
  );

  const missingReferencePoints = officialQuestions.filter(
    (question) => !hasUsableReferencePoints(question)
  );

  const distributionFailures = [];

  const roleTotals = new Map();

  for (const role of officialRoles) {
    let roleTotal = 0;

    for (const experienceLevel of EXPERIENCE_LEVELS) {
      const group = officialQuestions.filter(
        (question) =>
          question.role === role &&
          question.experienceLevel === experienceLevel
      );

      roleTotal += group.length;

      if (group.length !== QUESTIONS_PER_ROLE_EXPERIENCE) {
        distributionFailures.push(
          `${role} | ${experienceLevel}: ${group.length}/${QUESTIONS_PER_ROLE_EXPERIENCE}`
        );
      }

      for (const interviewType of INTERVIEW_TYPES) {
        const typeCount = group.filter(
          (question) => question.interviewType === interviewType
        ).length;

        if (
          typeCount !==
          getExpectedTypeDistribution()[interviewType]
        ) {
          distributionFailures.push(
            `${role} | ${experienceLevel} | ${interviewType}: ${typeCount}/${getExpectedTypeDistribution()[interviewType]}`
          );
        }
      }
    }

    roleTotals.set(role, roleTotal);

    if (
      roleTotal !==
      QUESTIONS_PER_ROLE_EXPERIENCE * EXPERIENCE_LEVELS.length
    ) {
      distributionFailures.push(
        `${role}: total ${roleTotal}/50`
      );
    }
  }

  return {
    officialQuestions,
    duplicateGroups,
    missingReferencePoints,
    distributionFailures,
    roleTotals,
  };
}

// =========================================================
// BACKFILL REFERENCE POINTS
// =========================================================

async function backfillReferencePoints(questions) {
  const operations = [];

  for (const question of questions) {
    if (hasUsableReferencePoints(question)) {
      continue;
    }

    const generated = buildReferencePoints({
      question: question.question,
      interviewType: question.interviewType,
      category: question.category,
      keyPoints: question.keyPoints,
    });

    if (generated.length < 4) {
      console.log(
        `⚠️ Could not generate 4+ reference points for ${question._id}`
      );

      continue;
    }

    operations.push({
      updateOne: {
        filter: {
          _id: question._id,
        },

        update: {
          $set: {
            referencePoints: generated,
          },
        },
      },
    });
  }

  if (!operations.length) {
    console.log(
      "✅ Existing active questions already have usable reference points."
    );

    return 0;
  }

  console.log(
    `\n🛠️ Backfilling reference points for ${operations.length} questions...`
  );

  const result = await CareerQuestion.bulkWrite(operations, {
    ordered: false,
  });

  console.log(
    `✅ Reference-point backfill complete. Modified: ${result.modifiedCount}`
  );

  return result.modifiedCount;
}

// =========================================================
// BUILD A BRAND-NEW OFFICIAL BANK IN MEMORY
// =========================================================

function buildFreshQuestionBank(officialRoles) {
  const generatedQuestions = [];

  // This is the most important duplicate protection.
  //
  // Every generated question is normalized and checked against
  // EVERY question already generated in this fresh bank.
  const globallyUsedQuestions = new Set();

  // Tracks repeated question structures within the same
  // role + experience + interview type.
  const questionPatternCounts = new Map();

  function getQuestionPattern(question) {
    return normalizeQuestionText(question)
      .replace(/\b\d+\b/g, "number")
      .replace(
        /\b(fresher|experienced professional)\b/g,
        "experience"
      )
      .replace(
        /\b(software developer|frontend developer|backend developer|full stack developer|qa testing|devops engineer|ai engineer|cybersecurity engineer|cybersecurity analyst|cloud engineer|cloud architect|data analyst|business analyst|business development executive|data scientist|product analyst|data engineer|ml engineer|embedded engineer|electronics engineer|electrical engineer|vlsi engineer|robotics engineer|hr recruiter|marketing|project coordinator|operations|product manager|sustainability|renewable energy)\b/g,
        "role"
      )
      .replace(/\s+/g, " ")
      .trim();
  }

  for (const role of officialRoles) {
    const profile = ROLE_PROFILES[role];

    for (const experienceLevel of EXPERIENCE_LEVELS) {
      for (const interviewType of INTERVIEW_TYPES) {
        const templates = QUESTION_LIBRARY[interviewType];

        const requiredCount =
          TARGET_DISTRIBUTION[interviewType];

        const selectedIndexes = getRotatedTemplateIndices({
          totalTemplates: templates.length,
          count: requiredCount,
          role,
          experienceLevel,
          interviewType,
        });

        for (const index of selectedIndexes) {
          const candidate = buildQuestionFromTemplate({
            role,
            profile,
            experienceLevel,
            interviewType,
            template: templates[index],
          });

          const normalized = normalizeQuestionText(
            candidate.question
          );

          if (!normalized) {
            throw new Error(
              `Generated empty question for ${role} | ${experienceLevel} | ${interviewType}`
            );
          }

          // HARD STOP:
          // Never allow duplicate question text into the new bank.
          if (globallyUsedQuestions.has(normalized)) {
            throw new Error(
              `Generated duplicate question before database insert:\n${candidate.question}\n\nRole: ${role}\nExperience: ${experienceLevel}\nInterview Type: ${interviewType}`
            );
          }

          // Track repeated question structures.
          // This helps the final audit identify areas where
          // questions are structurally too similar.
          const pattern = getQuestionPattern(
            candidate.question
          );

          const patternKey =
            `${role}|${experienceLevel}|${interviewType}|${pattern}`;

          const currentPatternCount =
            questionPatternCounts.get(patternKey) || 0;

          questionPatternCounts.set(
            patternKey,
            currentPatternCount + 1
          );

          if (!hasUsableReferencePoints(candidate)) {
            throw new Error(
              `Generated question has fewer than 4 reference points: ${candidate.question}`
            );
          }

          globallyUsedQuestions.add(normalized);

          generatedQuestions.push(candidate);
        }
      }
    }
  }

  if (generatedQuestions.length !== EXPECTED_TOTAL) {
    throw new Error(
      `Generated ${generatedQuestions.length} questions, expected ${EXPECTED_TOTAL}`
    );
  }

  return generatedQuestions;
}


// =========================================================
// ARCHIVE OLD ACTIVE OFFICIAL QUESTIONS
// =========================================================

async function archiveActiveOfficialQuestions(officialRoles) {
  const result = await CareerQuestion.updateMany(
    {
      role: {
        $in: officialRoles,
      },

      isActive: true,
    },

    {
      $set: {
        isActive: false,
      },

      $inc: {
        version: 1,
      },
    }
  );

  console.log(
    `🗄️ Archived old active official questions: ${result.modifiedCount}`
  );

  return result.modifiedCount;
}

// =========================================================
// INSERT FRESH BANK
// =========================================================

async function insertFreshQuestionBank(questions) {
  console.log(
    `\n📥 Inserting fresh active Question Bank: ${questions.length} questions...`
  );

  await CareerQuestion.insertMany(questions, {
    ordered: true,
  });

  console.log(
    `✅ Inserted ${questions.length} fresh active questions.`
  );
}

// =========================================================
// VERIFY REFERENCE-POINT COVERAGE
// =========================================================

async function verifyReferencePointCoverage(officialRoles) {
  const questions = await CareerQuestion.find({
    role: {
      $in: officialRoles,
    },

    isActive: true,
  })

    .select({
      _id: 1,
      role: 1,
      experienceLevel: 1,
      interviewType: 1,
      question: 1,
      referencePoints: 1,
    })
    .lean();

  const missing = questions.filter(
    (question) => !hasUsableReferencePoints(question)
  );

  console.log(
    `📌 Reference-point coverage: ${
      questions.length - missing.length
    }/${questions.length}`
  );

  if (missing.length) {
    for (const question of missing.slice(0, 20)) {
      console.log(
        `   ❌ ${question.role} | ${question.experienceLevel} | ${question.interviewType} | ${question._id}`
      );
    }
  } else {
    console.log(
      "✅ Every active official Question Bank question has at least 4 reference points."
    );
  }

  return {
    total: questions.length,
    missing: missing.length,
  };
}

// =========================================================
// FINAL DATABASE VERIFICATION
// =========================================================

async function verifyFinalQuestionBank(officialRoles) {
  const questions = await CareerQuestion.find({
    role: {
      $in: officialRoles,
    },

    isActive: true,
  }).lean();

  const analysis = analyzeActiveBank(
    questions,
    officialRoles
  );

  console.log("\n========================================");
  console.log("FINAL QUESTION BANK VERIFICATION");
  console.log("========================================");

  console.log(
    `📚 Total active official questions: ${analysis.officialQuestions.length}`
  );

  console.log(
    `🎯 Expected total: ${EXPECTED_TOTAL}`
  );

  console.log(
    `🧩 Duplicate question groups: ${analysis.duplicateGroups.length}`
  );

  console.log(
    `📌 Missing/incomplete reference points: ${analysis.missingReferencePoints.length}`
  );

  console.log(
    `❌ Distribution failures: ${analysis.distributionFailures.length}`
  );

  // -------------------------------------------------------
  // DUPLICATE REPORT
  // -------------------------------------------------------

  if (analysis.duplicateGroups.length) {
    console.log("\n⚠️ Duplicate examples:");

    for (
      const group of analysis.duplicateGroups.slice(0, 10)
    ) {
      console.log(`   • ${group[0].question}`);

      for (const item of group.slice(0, 5)) {
        console.log(
          `     - ${item.role} | ${item.experienceLevel} | ${item.interviewType}`
        );
      }
    }
  } else {
    console.log(
      "✅ No duplicate question groups found."
    );
  }

  // -------------------------------------------------------
  // DISTRIBUTION REPORT
  // -------------------------------------------------------

  if (analysis.distributionFailures.length) {
    console.log("\n⚠️ Distribution examples:");

    for (
      const failure of analysis.distributionFailures.slice(
        0,
        20
      )
    ) {
      console.log(`   • ${failure}`);
    }
  } else {
    console.log(
      "✅ All role, experience, and interview-type distributions are correct."
    );
  }

  // -------------------------------------------------------
  // ROLE VERIFICATION
  // -------------------------------------------------------

  for (const role of officialRoles) {
    const fresherCount =
      analysis.officialQuestions.filter(
        (question) =>
          question.role === role &&
          question.experienceLevel === "fresher"
      ).length;

    const experiencedCount =
      analysis.officialQuestions.filter(
        (question) =>
          question.role === role &&
          question.experienceLevel ===
            "experienced professional"
      ).length;

    if (
      fresherCount === QUESTIONS_PER_ROLE_EXPERIENCE &&
      experiencedCount === QUESTIONS_PER_ROLE_EXPERIENCE
    ) {
      console.log(
        `✅ ${role}: Fresher ${fresherCount}/25 | Working Professional ${experiencedCount}/25`
      );
    }
  }

  console.log("\n========================================");

  const passed =
    analysis.officialQuestions.length === EXPECTED_TOTAL &&
    analysis.duplicateGroups.length === 0 &&
    analysis.missingReferencePoints.length === 0 &&
    analysis.distributionFailures.length === 0;

  if (passed) {
    console.log(
      "🎉 QUESTION BANK SEED / REBUILD PASSED"
    );

    console.log("✅ 30 official roles");
    console.log("✅ 2 experience levels");
    console.log(
      "✅ 25 questions per role + experience"
    );
    console.log(
      "✅ Exact distribution: HR 5 + all other types 4"
    );
    console.log("✅ 1500 active official questions");
    console.log("✅ 0 duplicate question groups");
    console.log(
      "✅ Every question has at least 4 reference points"
    );
  } else {
    console.log(
      "❌ QUESTION BANK VERIFICATION FAILED"
    );
  }

  console.log(
    "========================================\n"
  );

  return passed;
}

// =========================================================
// CONNECT TO MONGODB
// =========================================================

async function connectDB() {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error(
      "MONGO_URI is missing from .env"
    );
  }

  await mongoose.connect(mongoURI);

  console.log("✅ MongoDB Connected");
}

// =========================================================
// MAIN
// =========================================================

async function seedCareerQuestions() {
  try {
    await connectDB();

    const officialRoles = getOfficialRoles();

    console.log(
      `\n🎯 Official roles: ${officialRoles.length}`
    );

    console.log(
      `🎯 Questions per role + experience: ${QUESTIONS_PER_ROLE_EXPERIENCE}`
    );

    console.log(
      `🎯 Expected active total: ${EXPECTED_TOTAL}`
    );

    // -------------------------------------------------------
    // Load current active official bank.
    // -------------------------------------------------------

    const existingQuestions =
      await CareerQuestion.find({
        role: {
          $in: officialRoles,
        },

        isActive: true,
      }).lean();

    console.log(
      `📚 Existing active official questions: ${existingQuestions.length}`
    );

    const currentAnalysis =
      analyzeActiveBank(
        existingQuestions,
        officialRoles
      );

    console.log(
      `🔁 Existing duplicate groups: ${currentAnalysis.duplicateGroups.length}`
    );

    console.log(
      `📌 Existing reference-point gaps: ${currentAnalysis.missingReferencePoints.length}`
    );

    console.log(
      `❌ Existing distribution failures: ${currentAnalysis.distributionFailures.length}`
    );

    // -------------------------------------------------------
    // Decide whether old bank should be rebuilt.
    // -------------------------------------------------------

    const needsRebuild =
      AUTO_REBUILD_DUPLICATE_BANK &&
      (
        currentAnalysis.officialQuestions.length !==
          EXPECTED_TOTAL ||

        currentAnalysis.duplicateGroups.length > 0 ||

        currentAnalysis.missingReferencePoints.length > 0 ||

        currentAnalysis.distributionFailures.length > 0
      );

    if (needsRebuild) {
      console.log(
        "\n🚧 Existing bank requires a quality rebuild."
      );

      console.log(
        "ℹ️ Old active official questions will be archived, not deleted."
      );

      // -----------------------------------------------------
      // IMPORTANT:
      //
      // Generate and validate the complete fresh bank BEFORE
      // changing anything in MongoDB.
      //
      // If generation fails because of a duplicate,
      // the current database remains untouched.
      // -----------------------------------------------------

      const freshQuestions =
        buildFreshQuestionBank(
          officialRoles
        );

      console.log(
        `✅ Fresh bank generated in memory: ${freshQuestions.length} questions`
      );

      // -----------------------------------------------------
      // Only after successful generation do we archive the
      // old active records.
      // -----------------------------------------------------

      await archiveActiveOfficialQuestions(
        officialRoles
      );

      await insertFreshQuestionBank(
        freshQuestions
      );
    } else if (
      currentAnalysis.missingReferencePoints.length > 0
    ) {
      // Safety fallback if AUTO_REBUILD_DUPLICATE_BANK
      // is ever switched off.

      await backfillReferencePoints(
        existingQuestions
      );
    } else {
      console.log(
        "\n✅ Existing official Question Bank already satisfies the structural and duplicate checks. No rebuild required."
      );
    }

    // -------------------------------------------------------
    // Final verification after rebuild/backfill/no-op.
    // -------------------------------------------------------

    const passed =
      await verifyFinalQuestionBank(
        officialRoles
      );

    if (!passed) {
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(
      "\n❌ Career Question Seed Failed:"
    );

    console.error(error);

    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();

    console.log(
      "🔌 MongoDB connection closed."
    );
  }
}

// =========================================================
// RUN
// =========================================================

seedCareerQuestions();
