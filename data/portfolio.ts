export type SocialIconKey = "github" | "linkedin" | "mail";

export type InfoIconKey =
  | "user"
  | "mail"
  | "mapPin"
  | "phone"
  | "graduationCap"
  | "award";

export type SkillIconKey =
  | "java"
  | "c"
  | "html5"
  | "css3"
  | "tailwind"
  | "javascript"
  | "react"
  | "mysql"
  | "sql"
  | "mongodb"
  | "dsa"
  | "oop"
  | "dbms"
  | "git"
  | "figma";

export interface ProfileData {
  brand: string;
  name: string;
  fullName: string;
  availabilityBadge: string;
  greeting: string;
  role: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  cgpa: string;
  resumeUrl: string;
  avatar: string;
  avatarAlt: string;
  floatingCards: readonly [string, string];
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  iconKey: SocialIconKey;
}

export interface InfoItem {
  label: string;
  value: string;
  iconKey: InfoIconKey;
  href?: string;
}

export interface AboutData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  infoItems: InfoItem[];
}

export interface SkillItem {
  name: string;
  iconKey: SkillIconKey;
  level?: string;
}

export interface SkillsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  intro: string;
  items: SkillItem[];
}

export interface ProjectItem {
  title: string;
  badge: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  codeUrl: string;
}

export interface ProjectsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  liveDemoLabel: string;
  viewCodeLabel: string;
  items: ProjectItem[];
}

export interface EducationItem {
  degree: string;
  college: string;
  score: string;
  year: string;
}

export interface EducationData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: EducationItem[];
}

export interface CertificationItem {
  title: string;
  subtitle: string;
  issuer: string;
  url?: string;
}

export interface CertificationsData {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  items: CertificationItem[];
}

export interface CtaData {
  title: string;
  description: string;
  emailLabel: string;
  linkedinLabel: string;
  linkedinUrl: string;
}

export interface PortfolioData {
  profile: ProfileData;
  navLinks: NavLink[];
  downloadCvLabel: string;
  heroActions: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  socials: SocialLink[];
  about: AboutData;
  skills: SkillsData;
  projects: ProjectsData;
  education: EducationData;
  certifications: CertificationsData;
  cta: CtaData;
  footer: {
    copyrightHolder: string;
    rightsText: string;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    brand: "Banke vyas",
    name: "Banke",
    fullName: "Banke Vyas",
    availabilityBadge: "Available for Opportunities",
    greeting: "Hi, I'm",
    role: "Computer Science Undergraduate & Software Developer",
    tagline:
      "Building clean, practical web applications with Java, React, and modern databases while sharpening problem-solving skills every day.",
    email: "bankevyas01@gmail.com",
    phone: "+91 9111551578",
    location: "India",
    cgpa: "8.5 / 10",
    resumeUrl: "/resume.pdf",
    avatar: "/Ankit.jpeg",
    avatarAlt: "Portrait of Banke",
    floatingCards: [
      "Turning Ideas into Real Applications",
      "Build / Learn / Improve / Repeat",
    ],
  },
  navLinks: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "education", label: "Education", href: "#education" },
    { id: "certificates", label: "Certificates", href: "#certificates" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  downloadCvLabel: "Download CV",
  heroActions: {
    primaryLabel: "View My Projects",
    primaryHref: "#projects",
    secondaryLabel: "Contact Me",
    secondaryHref: "#contact",
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com",
      iconKey: "github",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      iconKey: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:ankit@example.com",
      iconKey: "mail",
    },
  ],
  about: {
    eyebrow: "About Me",
    titlePrefix: "Get to know",
    titleHighlight: "me",
    description:
      "I am a Computer Science undergraduate passionate about software engineering, clean UI design, and structured problem solving. I enjoy turning complex ideas into intuitive, reliable applications using modern web technologies and strong core CS fundamentals.",
    ctaLabel: "More About Me",
    ctaHref: "#education",
    infoItems: [
      {
        label: "Name",
        value: "Banke",
        iconKey: "user",
      },
      {
        label: "Email",
        value: "bankevyas01@gmail.com",
        iconKey: "mail",
        href: "mailto:bankevyas01@gmail.com",
      },
      {
        label: "Location",
        value: "Bhind, Madhya Pradesh",
        iconKey: "mapPin",
      },
      {
        label: "Phone",
        value: "+91 9111551578",
        iconKey: "phone",
        href: "tel:+919876543210",
      },
      {
        label: "Education",
        value: "B.Tech in Computer Science",
        iconKey: "graduationCap",
      },
      {
        label: "CGPA",
        value: "8.5 / 10",
        iconKey: "award",
      },
    ],
  },
  skills: {
    eyebrow: "My Toolkit",
    titlePrefix: "Technical",
    titleHighlight: "Skills",
    intro:
      "A focused set of programming languages, frontend tools, and core computer science fundamentals I use to build and ship projects.",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "C", iconKey: "c" },
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "React", iconKey: "react" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "SQL", iconKey: "sql" },
      { name: "MongoDB", iconKey: "mongodb", level: "Learning" },
      { name: "DSA", iconKey: "dsa" },
      { name: "OOP", iconKey: "oop" },
      { name: "DBMS", iconKey: "dbms" },
      { name: "Git & GitHub", iconKey: "git" },
      { name: "Figma", iconKey: "figma", level: "Basic" },
    ],
  },
  projects: {
    eyebrow: "Featured Work",
    titlePrefix: "Recent",
    titleHighlight: "Projects",
    liveDemoLabel: "Live Demo",
    viewCodeLabel: "View Code",
    items: [
      {
        title: "SkillPath — Learning Roadmap Tracker",
        badge: "Web App",
        description:
          "A structured learning companion that helps students organize technical roadmaps, track milestone completion, and stay consistent.",
        bullets: [
          "Interactive topic checklists with progress tracking",
          "Responsive layout built with React and Tailwind CSS",
          "Clean, distraction-free study dashboard",
        ],
        image: "/projects/skillpath.png",
        imageAlt: "SkillPath Learning Roadmap Tracker preview",
        liveUrl: "https://example.com/skillpath",
        codeUrl: "https://github.com",
      },
      {
        title: "Student Result Management System",
        badge: "Full Stack",
        description:
          "A database-driven academic portal for managing student records, subject marks, GPA calculations, and printable grade reports.",
        bullets: [
          "Normalized relational schema powered by MySQL",
          "Automated SGPA/CGPA computation and validation",
          "Role-based views for administrators and students",
        ],
        image: "/projects/result-system.png",
        imageAlt: "Student Result Management System preview",
        liveUrl: "",
        codeUrl: "https://github.com",
      },
    ],
  },
  education: {
    eyebrow: "Academic Background",
    titlePrefix: "My",
    titleHighlight: "Education",
    items: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        college: "Institute of Technology & Engineering",
        score: "CGPA: 8.5 / 10",
        year: "2022 – 2026",
      },
      {
        degree: "Senior Secondary (Class XII)",
        college: "Central Board of Secondary Education",
        score: "Percentage: 90%",
        year: "2021 – 2022",
      },
    ],
  },
  certifications: {
    eyebrow: "Credentials",
    titlePrefix: "My",
    titleHighlight: "Certifications",
    items: [
      {
        title: "Infosys Springboard",
        subtitle: "Java Programming & Software Engineering Fundamentals",
        issuer: "Infosys",
        url: "https://infyspringboard.onwingspan.com",
      },
    ],
  },
  cta: {
    title: "Let's Work Together",
    description:
      "I'm currently open to internships, entry-level software developer roles, and collaborative projects. Feel free to reach out!",
    emailLabel: "Send Email",
    linkedinLabel: "Connect on LinkedIn",
    linkedinUrl: "https://linkedin.com",
  },
  footer: {
    copyrightHolder: "Ankit",
    rightsText: "All rights reserved.",
  },
};
