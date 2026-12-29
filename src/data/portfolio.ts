export type ProjectCategory =
  | "All"
  | "Frontend"
  | "Full Stack"
  | "Dashboards"
  | "PWA / Mobile";

export type SocialPlatform = "github" | "linkedin" | "codepen" | "freecodecamp";

export interface SocialLink {
  name: string;
  platform: SocialPlatform;
  href: string;
  handle: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  company: string;
  description: string;
  categories: Exclude<ProjectCategory, "All">[];
  tags: string[];
  links?: ProjectLink[];
  highlight?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  role: string;
  technologies: string[];
  bullets: string[];
  current?: boolean;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
}

export const SITE_CONFIG = {
  wordmark: "Ankur.",
  name: "Ankur Choudhury",
  headline: "Frontend Developer building fast, scalable React & Next.js apps",
  bio: "Software Developer with 5+ years of expertise in building scalable web and mobile applications using React, Next.js, and TypeScript. Experienced in designing robust frontend architectures and implementing cloud-based deployments (AWS, GCP, Firebase) that streamline development workflows. Successfully delivered critical solutions across E-commerce, Renewable Energy, and LegalTech sectors, with a consistent focus on clean code, system scalability, and performance optimization.",
  location: "New Delhi, India",
  availability: "Open to senior frontend & full-stack roles",
  email: "ankur99thlife@gmail.com",
  phone: "+91-6000568124",
  phoneHref: "tel:+916000568124",
  yearsExperience: "5+",
  sectors: ["E-commerce", "Renewable Energy", "LegalTech"],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    platform: "github",
    href: "https://github.com/ankur99",
    handle: "@ankur99",
  },
  {
    name: "LinkedIn",
    platform: "linkedin",
    href: "https://www.linkedin.com/in/ankur-choudhury-3207a0117",
    handle: "ankur-choudhury",
  },
  {
    name: "CodePen",
    platform: "codepen",
    href: "https://codepen.io/ankur99",
    handle: "@ankur99",
  },
  {
    name: "freeCodeCamp",
    platform: "freecodecamp",
    href: "https://www.freecodecamp.org/ankur99",
    handle: "@ankur99",
  },
];

export const IMPACT_HIGHLIGHTS: ImpactMetric[] = [
  {
    value: "30%",
    label: "Lead conversion increase",
    context: "letsevleasing.com",
  },
  {
    value: "25%",
    label: "Higher user engagement",
    context: "1K Shopping App games",
  },
  {
    value: "25%",
    label: "Faster document processing",
    context: "50+ advocates · LKS IP System",
  },
  {
    value: "15%",
    label: "Fewer barcode scanning errors",
    context: "WebAssembly PWA",
  },
  {
    value: "15%",
    label: "Agent efficiency boost",
    context: "Zingbus agent portal",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Frontend",
  "Full Stack",
  "Dashboards",
  "PWA / Mobile",
];

export const PROJECTS: Project[] = [
  {
    id: "pluvia-ai",
    title: "Pluvia.ai Landing Page & Weather Radar Dashboard",
    company: "Shuru Tech",
    description:
      "Real-time MapTiler rain radar with interactive forecast animations, step-by-step boundary alert creation wizard with geometry/self-intersection validation, WorkOS RBAC user management, and fast responsive landing page.",
    categories: ["Frontend", "Dashboards"],
    tags: ["Remix", "React", "MapTiler", "WorkOS", "Tailwind CSS"],
    links: [{ label: "pluvia.ai", href: "https://pluvia.ai" }],
    featured: true,
  },
  {
    id: "lets-ev-leasing",
    title: "Lets EV Leasing B2C Platform",
    company: "Matrix Gas and Renewables",
    description:
      "Built and deployed the consumer website contributing to a 30% lift in lead conversion; led the frontend team and introduced Husky, ESLint, and Prettier.",
    categories: ["Frontend"],
    tags: ["React.js", "Redux", "Tailwind CSS", "Firebase Hosting", "AWS"],
    links: [{ label: "letsevleasing.com", href: "https://letsevleasing.com" }],
    highlight: "+30% lead conversion",
    featured: true,
  },
  {
    id: "cng-allocation-dashboard",
    title: "CNG Gas Allocation & Scheduling Dashboard",
    company: "Matrix Gas and Renewables",
    description:
      "Internal dashboard managing allocation and scheduling across client locations.",
    categories: ["Dashboards", "Frontend"],
    tags: ["React.js", "Ant Design", "Docker", "Figma"],
  },
  {
    id: "warehouse-picker-pwa",
    title: "Warehouse Picker App & Barcode PWA",
    company: "One Kirana Bazar",
    description:
      "React Native Picker app plus Next.js mobile web PWA replacing Excel-based warehouse picking, with a WebAssembly barcode scanner cutting errors by 15%.",
    categories: ["PWA / Mobile", "Frontend"],
    tags: ["Next.js", "React Native", "WebAssembly", "PWA", "Firebase"],
    highlight: "-15% scan errors",
    featured: true,
  },
  {
    id: "1k-games",
    title: "1k Premier League & 5ka Punch Games",
    company: "One Kirana Bazar",
    description:
      "Real-time interactive games inside the 1K Shopping App built with Preact and Firestore, boosting engagement by 25%.",
    categories: ["Full Stack", "PWA / Mobile"],
    tags: ["Preact", "Firestore", "Node.js", "Figma"],
    highlight: "+25% engagement",
  },
  {
    id: "ip-management-admin",
    title: "IP Management Admin Panel",
    company: "Lakshmi Kumaran & Sridharan",
    description:
      "Admin workflow platform for 50+ advocates with AWS S3 CI/CD and Microsoft Office/Outlook web integrations, cutting document processing time by 25% and manual tasks by 20%.",
    categories: ["Dashboards", "Full Stack"],
    tags: ["Next.js", "React.js", "Redux", "Ant Design", "AWS"],
    highlight: "-25% processing time",
  },
  {
    id: "zingbus-portals",
    title: "Zingbus Booking & Agent Portals",
    company: "Zingbus",
    description:
      "Customer ticket booking and seat selection UI plus agent portal boosting agent efficiency by 15%.",
    categories: ["Frontend", "Dashboards"],
    tags: ["React.js", "Styled Components", "Ant Design", "Google Maps API"],
    links: [{ label: "zingbus.com", href: "https://www.zingbus.com" }],
    highlight: "+15% agent efficiency",
  },
  {
    id: "postcard-vegnonveg",
    title: "Postcard Resorts & VegNonVeg UI",
    company: "Deepspace9 Technologies",
    description:
      "Built postcardresorts.com from scratch (Laravel, jQuery, SCSS) and improved UI/accessibility on vegnonveg.com.",
    categories: ["Frontend", "Full Stack"],
    tags: ["Laravel", "jQuery", "SCSS", "React.js", "Webpack"],
    links: [
      { label: "postcardresorts.com", href: "https://www.postcardresorts.com" },
      { label: "vegnonveg.com", href: "https://www.vegnonveg.com" },
    ],
  },
  {
    id: "pushpak-flight-ecommerce",
    title: "PUSHPAK Flight Booking & E-commerce",
    company: "ABS Solutions",
    description:
      "Full-stack flight booking agent site, e-commerce store, and Tally ERP integration (Tally TRP).",
    categories: ["Full Stack"],
    tags: ["PHP", "AJAX", "Bootstrap", "MySQL"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Shuru Tech",
    location: "Remote, IN",
    period: "Feb 2026 – Jul 2026",
    role: "Senior Frontend Developer",
    technologies: ["Remix", "React", "WorkOS", "MapTiler", "Tailwind CSS"],
    current: true,
    bullets: [
      "Built a weather dashboard using MapTiler to display real-time rain radar imagery and interactive forecast animations.",
      "Developed an alert creation wizard with step-by-step validation for user-drawn boundaries, checking for size constraints, self-intersection, and valid mapping to ensure accurate weather alerts.",
      "Built a user management system using WorkOS to handle role-based access for different organization levels, including features to invite, edit, and manage user status.",
      "Developed the pluvia.ai landing page from scratch using React and Tailwind CSS, focusing on speed and responsiveness.",
    ],
  },
  {
    company: "Matrix Gas and Renewables Limited",
    location: "Gurugram, IN",
    period: "Oct 2023 – Jul 2025",
    role: "Senior Software Developer",
    technologies: [
      "React.js",
      "Redux",
      "Antd",
      "Tailwind CSS",
      "Firebase Hosting",
      "AWS",
      "Docker",
      "Figma",
    ],
    bullets: [
      "Developed the frontend for an internal dashboard to manage CNG gas allocation and scheduling across client locations.",
      "Built and deployed the B2C website frontend for letsevleasing.com, contributing to a 30% increase in lead conversion.",
      "Led the Lets EV frontend team and refactored the codebase for better scalability and maintainability; implemented Husky, ESLint, and Prettier to enforce code quality and streamline the developer workflow.",
    ],
  },
  {
    company: "One Kirana Bazar",
    location: "Gurugram, IN",
    period: "Aug 2021 – Apr 2023",
    role: "Senior Software Developer",
    technologies: [
      "Next.js",
      "React.js",
      "Redux",
      "Antd",
      "Material UI",
      "Preact",
      "Firebase",
      "Node.js",
      "AWS",
      "PWA",
    ],
    bullets: [
      "Led development of a React Native Picker app for order picking in 1k Kirana's warehouses, replacing the previous Excel-based system and improving order processing efficiency. Built a mobile web PWA using Next.js to streamline warehouse management tasks. Integrated a barcode scanner using WebAssembly, reducing scanning errors by 15%.",
      "Designed and developed frontend and backend for engaging games (1k Premier League and 5ka Punch) in Preact, utilizing Firestore as a backend for real-time functionality within the 1K Shopping App, increasing user engagement by 25%. Designed in Figma.",
      "Created reusable admin boilerplates using Ant Design, integrating tools like React-Query, Redux, Axios, and Styled Components to enhance developer productivity and reduce code duplication.",
    ],
  },
  {
    company: "Lakshmi Kumaran & Sridharan Law Firm",
    location: "Gurugram, IN",
    period: "Apr 2020 – Jul 2021",
    role: "Software Developer",
    technologies: [
      "Next.js",
      "React.js",
      "Redux",
      "Antd",
      "AWS",
      "Microsoft Office Tools",
    ],
    bullets: [
      "Developed an Admin Panel for the IP Management System using Ant Design and Redux, CI/CD with AWS S3 (DevOps), streamlining workflows for 50+ LKS Advocates and reducing document processing time by 25%.",
      "Integrated Microsoft Office tools and Outlook with web applications, improving document management and communication efficiency, leading to a 20% reduction in time spent on manual tasks.",
    ],
  },
  {
    company: "Zingbus",
    location: "Gurugram, IN",
    period: "Aug 2019 – Feb 2020",
    role: "Software Developer",
    technologies: [
      "React.js",
      "Redux",
      "Antd",
      "AWS",
      "Node.js",
      "Google Maps API",
    ],
    bullets: [
      "Developed the frontend of zingbus.com, a ticket booking portal, implementing a seat selection interface and booking features using React.js and Styled Components.",
      "Designed and developed the UI for the Zingbus agent portal, incorporating similar booking and seat selection features with Ant Design and Styled Components, enhancing agent efficiency by 15%.",
      "Created custom illustrations for social media campaigns using Adobe Illustrator, contributing to a 10% increase in brand visibility.",
    ],
  },
  {
    company: "Deepspace9 Technologies",
    location: "Gurugram, IN",
    period: "Oct 2018 – Jul 2019",
    role: "Full Stack Developer",
    technologies: [
      "Laravel",
      "PHP",
      "jQuery",
      "Bootstrap",
      "Webpack",
      "React.js",
      "MySQL",
    ],
    bullets: [
      "Developed the frontend for postcardresorts.com from scratch using Laravel, jQuery, and SCSS, improving user engagement with a responsive and dynamic interface.",
      "Contributed to UI improvements for vegnonveg.com, enhancing user experience and accessibility.",
      "Worked with Webpack for optimized build processes and version control with Git to manage codebase effectively.",
    ],
  },
  {
    company: "ABS Solutions",
    location: "Guwahati, IN",
    period: "Aug 2017 – Sep 2018",
    role: "Full Stack Developer",
    technologies: ["PHP", "XAMPP", "jQuery", "AJAX", "Bootstrap", "MySQL"],
    bullets: [
      "Developed the frontend and backend for the PUSHPAK flight booking agent website using JavaScript, Bootstrap, AJAX, and PHP, enhancing booking efficiency and user interaction.",
      "Created an e-commerce website, handling both frontend and backend development to deliver a seamless shopping experience.",
      "Worked on integrating Tally Software using Tally TRP for financial data management.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend Technologies",
    description: "UI architecture, component systems, and responsive styling",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Preact",
      "Alpine.js",
      "Tailwind CSS",
      "Ant Design",
      "Styled Components",
      "HTML5",
      "CSS3",
      "SCSS/SASS",
    ],
  },
  {
    title: "Backend & Cloud",
    description: "APIs, authentication, geospatial maps, and cloud deployments",
    items: ["Node.js", "PHP", "Firebase", "AWS", "WorkOS", "MapTiler"],
  },
  {
    title: "Developer Tools",
    description: "State management, data fetching, bundling, and design workflows",
    items: [
      "Redux / Redux Toolkit",
      "React Query",
      "Axios",
      "Git",
      "Webpack",
      "Docker",
      "Figma",
    ],
  },
];

export const EDUCATION: EducationItem = {
  institution: "GIMT, Guwahati",
  location: "Assam, India",
  degree: "Computer Science Engineering",
  period: "2013 – 2017",
};
