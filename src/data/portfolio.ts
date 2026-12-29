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
  role: string;
  description: string;
  categories: Exclude<ProjectCategory, "All">[];
  tags: string[];
  links?: ProjectLink[];
  image: string;
  imageAlt: string;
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
    title: "Pluvia.ai",
    company: "Shuru Tech",
    role: "Senior Frontend Developer",
    description:
      "Weather radar dashboard built with MapTiler for real-time rain radar imagery and interactive forecast animations, step-by-step boundary alert wizard with geometry/self-intersection validation, WorkOS RBAC user management, and fast responsive landing page.",
    categories: ["Frontend", "Dashboards"],
    tags: ["Remix", "React", "MapTiler", "WorkOS", "Tailwind CSS"],
    links: [{ label: "pluvia.ai", href: "https://pluvia.ai" }],
    image: "/images/projects/pluvia.png",
    imageAlt: "Pluvia.ai weather radar platform desktop screenshot",
    highlight: "Real-time radar",
    featured: true,
  },
  {
    id: "zingbus",
    title: "Zingbus",
    company: "Zingbus",
    role: "Software Developer",
    description:
      "Consumer ticket booking portal with interactive seat selection, plus an agent portal that boosted agent efficiency by 15%.",
    categories: ["Frontend", "Dashboards"],
    tags: [
      "React.js",
      "Redux",
      "Styled Components",
      "Ant Design",
      "Google Maps API",
    ],
    links: [{ label: "zingbus.com", href: "https://www.zingbus.com" }],
    image: "/images/projects/zingbus.png",
    imageAlt: "Zingbus ticket booking portal desktop screenshot",
    highlight: "+15% agent efficiency",
    featured: true,
  },
  {
    id: "postcard-resorts",
    title: "Postcard Resorts",
    company: "Deepspace9 Technologies",
    role: "Full Stack Developer",
    description:
      "Responsive luxury hospitality frontend built from scratch focused on smooth user experience and visual storytelling.",
    categories: ["Frontend", "Full Stack"],
    tags: ["Laravel", "jQuery", "SCSS", "MySQL"],
    links: [
      { label: "postcardresorts.com", href: "https://www.postcardresorts.com" },
    ],
    image: "/images/projects/postcardresorts.png",
    imageAlt: "Postcard Resorts luxury hospitality website desktop screenshot",
    highlight: "Hospitality UI",
    featured: true,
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
