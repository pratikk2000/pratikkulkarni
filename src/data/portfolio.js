export const profile = {
  name: "Pratik Kulkarni",
  title: "Senior Full-Stack Developer",
  email: "pratikk1916@gmail.com",
  mailto: "mailto:pratikk1916@gmail.com?subject=Let%E2%80%99s%20talk%20about%20a%20project",
  linkedin: "https://www.linkedin.com/in/pratikk19",
};

export const navigation = [
  ["Home", "home"],
  ["Projects", "work"],
  ["Expertise", "capabilities"],
  ["Experience", "leadership"],
  ["Skills", "toolkit"],
  ["Education", "education"],
  ["Contact", "contact"],
];

// Forward deployed engineering skills, used on every professional project.
export const fdeSkills = ["Requirement gathering", "Requirement analysis", "Direct customer work", "System integration", "Production rollout"];

// `slug` is the case study address. Add `demo: "https://..."` to a project to show a Live Demo link.
export const projects = [
  {
    name: "GintiAI",
    slug: "gintiai",
    period: "Feb 2024 to now",
    details: [
      "Real-time dashboard for customer footfall, gender demographics and group counts",
      "Two custom IoT devices integrated in coordination with OEMs",
      "MQTT data ingestion from devices",
      "Device settings configured through CMS Admin",
      "Delivery from backend APIs through frontend integration to production deployment",
    ],
    signal: "people",
    does: "counts people",
    category: "Retail analytics and IoT",
    kind: "Professional",
    summary: "A real-time retail analytics platform for customer footfall, gender demographics and group counts.",
    contribution: "Managed major delivery across backend APIs, frontend integration and production deployment. Integrated two custom IoT devices, coordinated with OEMs, implemented MQTT data ingestion and device configuration through CMS Admin.",
    stack: ["React.js", "Redux", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "MQTT", "InfluxDB", "Docker", "Deployment", "Device integrations", "OEM coordination", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration", "Leadership", "Team management", "Problem solving", "Cross-department planning", "Project coordination", ...fdeSkills],
  },
  {
    name: "NetraAI",
    slug: "netraai",
    period: "Jan 2024 to now",
    details: [
      "Monitoring interfaces for connected surveillance camera image feeds",
      "Integrations with multiple camera OEMs",
      "Reporting and ticket management",
      "Time-lapse features",
      "Backend API integration, storage and deployment",
    ],
    signal: "camera",
    does: "monitors cameras",
    category: "Camera monitoring",
    kind: "Professional",
    summary: "A platform for managing connected surveillance camera image feeds and monitoring workflows.",
    contribution: "Contributed camera OEM integrations, monitoring interfaces, backend APIs, reporting, ticket management and time-lapse features. Worked across frontend, backend, storage and deployment.",
    stack: ["React.js", "Redux", "Python", "FastAPI", "RabbitMQ", "MongoDB", "MinIO / S3", "PostgreSQL", "Docker", "Deployment", "Camera integration", "OEM coordination", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration", "Leadership", "Team management", "Problem solving", "Cross-department planning", "Project coordination", ...fdeSkills],
  },
  {
    name: "SentrixAI",
    slug: "sentrixai",
    period: "Oct 2023 to now",
    details: [
      "Processing of intrusion events from connected security panels",
      "Real-time alert interfaces",
      "Alert acknowledgement and reset workflows",
      "SMS and email notifications to support response",
    ],
    signal: "alarm",
    does: "raises alarms",
    category: "Real-time alert monitoring",
    kind: "Professional",
    summary: "An alert monitoring system for intrusion panels connected and configured through CMS Admin.",
    contribution: "Contributed to security event processing, real-time alert interfaces and backend services. Built alert acknowledgement and reset workflows, with SMS and email notifications to support response.",
    stack: ["React.js", "Redux", "Python", "FastAPI", "WebSocket", "PostgreSQL", "RabbitMQ", "Docker", "Intrusion panel integration", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration", "Leadership", "Team management", "Problem solving", "Cross-department planning", "Project coordination", ...fdeSkills],
  },
  {
    name: "CMS Admin",
    slug: "cms-admin",
    period: "Aug 2023 to now",
    details: [
      "Configuration of cameras, intrusion panels and people-counting devices",
      "System-wide dashboards",
      "Reports and device management workflows",
      "Administration layer for the connected products, including SentrixAI",
    ],
    signal: "config",
    does: "configures them all",
    category: "Central device configuration",
    kind: "Professional",
    summary: "A centralized administration portal to configure cameras, intrusion panels and people-counting devices.",
    contribution: "Developed device configuration interfaces, dashboards, reports and management workflows. The portal provides the administration layer for connected products, including panels monitored by SentrixAI.",
    stack: ["React.js", "Redux", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "Docker", "MongoDB", "Device integrations", "Git", "GitHub", "Postman", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration", "Leadership", "Team management", "Problem solving", "Cross-department planning", "Project coordination", ...fdeSkills],
  },
  {
    name: "YourHelp",
    slug: "yourhelp",
    flow: [["Donors"], ["NGOs", "Orphanages", "Old-age homes"]],
    category: "Community support platform",
    kind: "Final year project, 2022",
    summary: "A web-based donation and social-help platform connecting donors with NGOs, orphanages, old-age homes and other social-service organisations through a shared system.",
    contribution: "Designed around accessible community support and donor–organisation connectivity. Organisations can communicate their needs, while donors can discover causes and review donation history.",
    details: [
      "Donor registration, login, profiles, organisation discovery and donation history",
      "Central admin for donors, organisations, social-service records and donations",
      "Organisation records and needs, with supporting documents",
      "Donation requests, records and reports",
      "Organisation information and contact details to help donors choose causes",
    ],
    stack: ["React.js", "Bootstrap", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "BloodConnect",
    formalName: "Online Blood Bank Management System",
    slug: "bloodconnect",
    flow: [["Donors", "Blood banks"], ["Hospitals", "Recipients"]],
    category: "Healthcare information system",
    kind: "Final year project, 2019",
    summary: "A centralized web platform concept to improve coordination between donors, blood banks, hospitals and recipients in Aurangabad.",
    contribution: "Focused on making blood availability easier to find and simplifying donor and blood bank information management. The project was also co-authored as “Online Blood Bank Information System in Aurangabad.” Vol. 8, Issue 3, pp. 75–80 · ISSN 2278-1323.",
    details: [
      "Donor registration, login and profile management",
      "Blood bank registration and information management",
      "Blood stock updates and blood availability search",
      "Donor information to help connect potential donors with people in need",
      "Donation camp information",
      "Centralized donor, blood bank and hospital-related information",
    ],
    stack: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
  },
  {
    name: "Impact of Social Media on Students",
    slug: "social-media-impact",
    flow: [["274 survey records", "13 attributes"], ["Logistic Regression", "Random Forest"]],
    flowCore: "Data analysis",
    category: "Machine learning and educational research",
    kind: "Academic project, 2021",
    summary: "A machine learning-based study of social media use and its relationship to students’ personal lives, behaviour and academic performance.",
    contribution: "Collected survey responses through Google Forms (274 records, 13 attributes), then applied supervised classification to identify usage patterns and predict potential effects. Examined positive outcomes such as learning and communication alongside distraction, excessive use and behavioural changes.",
    details: [
      "Analysed platform preferences, time spent and communication habits",
      "Preprocessed survey data and examined patterns and relationships",
      "Applied Logistic Regression as the main classification method",
      "Applied Random Forest as an alternative classification method",
      "Studied possible effects on personal life and academic performance",
    ],
    stack: ["Machine Learning", "Data analysis", "Logistic Regression", "Random Forest", "Google Forms"],
  },
];

const nonTechnical = new Set([...fdeSkills, "Device integrations", "Camera integration", "Intrusion panel integration", "OEM coordination", "Git", "GitHub", "Postman", "Deployment", "Production support", "Technical planning", "Solution design", "Team coordination", "Mentoring", "Cross-functional collaboration", "Leadership", "Team management", "Problem solving", "Cross-department planning", "Project coordination"]);
/** The languages, frameworks and services in a project's stack, without practices and general tools. */
export const technologies = ({ stack }) => stack.filter((item) => !nonTechnical.has(item));

export const products = projects.filter(({ signal }) => signal);
export const academicProjects = projects.filter(({ signal }) => !signal);

// Skill names match the names used in each project's `stack`, so the toolkit can highlight them.
export const skillGroups = [
  ["Management skills", ["Team management", "Leadership", "Project coordination", "Cross-department planning", "Problem solving", "Mentoring", "Team coordination", "Technical planning", "Solution design", "Cross-functional collaboration"]],
  ["Forward deployed engineering (FDE)", fdeSkills],
  ["Frontend", ["React.js", "Redux", "JavaScript", "HTML", "CSS", "Bootstrap"]],
  ["Backend and APIs", ["Python", "FastAPI", "Node.js", "REST APIs", "PHP"]],
  ["Databases and storage", ["PostgreSQL", "MySQL", "MongoDB", "InfluxDB", "MinIO / S3"]],
  ["Messaging and integrations", ["RabbitMQ", "MQTT", "WebSocket", "Device integrations", "Camera integration", "Intrusion panel integration", "OEM coordination"]],
  ["DevOps and tools", ["Docker", "Deployment", "Git", "GitHub", "Postman", "Production support"]],
  ["Machine learning and data", ["Machine Learning", "Data analysis", "Logistic Regression", "Random Forest", "Google Forms"]],
];

export const responsibilities = [
  "End-to-end feature ownership",
  "Full-stack development",
  "Technical decision-making",
  "Backend and frontend architecture",
  "Third-party and hardware integrations",
  "Production deployments",
  "Vendor and OEM coordination",
  "Team leadership and guidance",
  "Project and cross-department planning",
];

export const management = {
  en: [
    ["Team of 15", "I manage 15 team members and keep their work coordinated."],
    ["Guidance", "I guide them on technical decisions and on how to approach a task."],
    ["Project support", "I help team members with their projects when they need it."],
    ["Problem solving", "I work through difficult technical issues together with the team."],
    ["Cross-department planning", "I plan and work with other departments on shared projects."],
    ["Requirements", "I clarify what is needed before work starts, so the team knows what to build."],
    ["Customers", "I work directly with customers and take their needs back to the team."],
    ["Vendors and OEMs", "I coordinate with vendors and device manufacturers on integrations."],
  ],
  de: [
    ["Team mit 15 Personen", "Ich leite 15 Teammitglieder und koordiniere ihre Arbeit."],
    ["Anleitung", "Ich berate sie bei technischen Entscheidungen und beim Vorgehen."],
    ["Projektunterstützung", "Ich helfe Teammitgliedern bei ihren Projekten, wenn sie Unterstützung brauchen."],
    ["Problemlösung", "Schwierige technische Probleme löse ich gemeinsam mit dem Team."],
    ["Abteilungs\u00adübergreifende Planung", "Gemeinsame Projekte plane und bearbeite ich mit anderen Abteilungen."],
    ["Anforderungen", "Vor Beginn der Arbeit kläre ich, was gebraucht wird, damit das Team weiß, was zu entwickeln ist."],
    ["Kunden", "Ich arbeite direkt mit Kunden und bringe ihre Anforderungen ins Team."],
    ["Lieferanten und OEMs", "Ich stimme Integrationen mit Lieferanten und Geräteherstellern ab."],
  ],
};

export const roles = [
  {
    title: "Senior Full-Stack Developer",
    dates: "Nov 2026 to now",
    work: "Technical ownership, architecture and engineering decisions, production reliability, OEM coordination and planning. Continuing to lead the team of 15.",
  },
  {
    title: "Full-Stack Developer",
    dates: "Jun 2025 to Oct 2026",
    work: "Led and guided a team of 15 from the start of this role. End-to-end product features, FastAPI services, database-backed workflows, third-party API and service integrations, Docker deployments and production support.",
  },
  {
    title: "Junior UI Developer",
    dates: "Nov 2023 to May 2025",
    work: "Responsive React and Redux interfaces, dashboards, reusable components, REST API integration and product workflows.",
  },
  {
    title: "Trainee UI Developer",
    dates: "Jun 2023 to Oct 2023",
    work: "Started in the R&D team, contributing React interfaces, reusable UI components and API integrations.",
  },
];

export const education = [
  {
    dates: "2019 to 2022",
    title: "B.Tech, Computer Science & Engineering",
    awardedBy: "DBATU",
    logos: [
      { src: "/images/logos/diems.png", width: 429, height: 175, alt: "Deogiri Institute of Engineering and Management Studies" },
      { src: "/images/logos/dbatu.png", width: 91, height: 130, alt: "Dr. Babasaheb Ambedkar Technological University" },
    ],
    detail: "Deogiri Institute of Engineering and Management Studies",
    grade: "8.23/10 CGPA",
    study: "Data structures and algorithms, database systems, computer networks, operating systems, software engineering, web technologies, AI and machine learning, computer architecture and distributed systems.",
  },
  {
    dates: "2016 to 2019",
    title: "Diploma, Computer Engineering",
    awardedBy: "MSBTE",
    logos: [
      { src: "/images/logos/mgm.png", width: 480, height: 240, alt: "MGM’s Polytechnic, Mahatma Gandhi Mission" },
      { src: "/images/logos/msbte.png", width: 111, height: 110, alt: "Maharashtra State Board of Technical Education" },
    ],
    detail: "MGM’s Polytechnic",
    grade: "80.50%",
    study: "Programming, data structures, database systems, computer networks, web technology, software engineering, operating systems and computer hardware.",
  },
];

// One award with two titles. `product` is shown as printed on the trophy.
export const award = {
  product: "Best In\u2011house Product Development Award",
  productDe: "Auszeichnung für die beste interne Produktentwicklung",
  year: "2024–2025",
  company: "Integrated Active Monitoring Pvt. Ltd., Pune",
  detail: "Recognized for professional contributions, performance and commitment, and for the work of the GintiAI team, which set a benchmark in excellence through collective dedication and hard work.",
  image: { src: "/images/ginti-product-award.jpg", width: 1040, height: 1040 },
};

export const certifications = [
  "Front-end Web Development with React",
  "Blockchain Essentials",
  "Build Your Own Chatbot, Level 1",
  "Cybersecurity Fundamentals",
  "Java and Python Full-stack Development and Manual Testing",
];

export const publication = {
  title: "Online Blood Bank Information System in Aurangabad",
  detail: "International Journal of Advanced Research in Computer Engineering & Technology (IJARCET), Vol. 8, Issue 3, March 2019, pp. 75–80, ISSN 2278-1323",
  detailDe: "International Journal of Advanced Research in Computer Engineering & Technology (IJARCET), Band 8, Heft 3, März 2019, S. 75–80, ISSN 2278-1323",
  summary: "Co-authored proposal for a centralized web platform connecting blood donors, blood banks and hospitals.",
  authors: "Chetana B. Bhagat, Abhishek L. Pophale, Pratik R. Kulkarni, Sauradh S. Mahalankar, Abhishek S. Sarode",
};

export const languages = [["English", "C2"], ["Hindi", "C2"], ["Marathi", "Native"]];
