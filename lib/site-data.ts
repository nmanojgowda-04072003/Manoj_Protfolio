/**
 * EDIT THIS FILE to update your portfolio. No component changes needed.
 *
 * PHOTO:    set `photo` in `profile` to a file in /public (transparent PNG works best).
 *           If the file is missing, a profile card is shown instead.
 * PROJECTS: add an object to `projects`. `liveUrl` shows a "Visit website" button,
 *           `repoUrl` shows a "Code" button, `image` is an optional screenshot in /public.
 * HOME:     `profile.stack` = the changing words in the headline, `stats` = the number row.
 */

export const profile = {
  name: "Manoj Gowda N",
  initials: "MG",
  role: "Software Development Engineer",
  location: "Bengaluru, India",
  stack: [
  "React.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "REST APIs",
  "WebSockets"
],
  intro: "React frontends, Node.js services and real-time systems, from architecture to deployment.",
  available: "Open to new opportunities",
  photo: "/profile-cutout.png", // transparent-background sketch portrait in /public
  photoColor: "/profile-color.webp", // original color photo, revealed around the cursor / finger
  email: "nmanojgowda47@gmail.com",
  resume: "/manoj-gowda-resume.pdf",
  linkedin: "https://linkedin.com/in/manoj-gowda-n",
  github: "https://github.com/nmanojgowda-04072003", // TODO: replace with your GitHub profile URL
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  period: string;
  description: string;
  highlights: string[];
  tags: string[];
  liveUrl?: string; // shows a "Visit website" button
  repoUrl?: string; // enables "Code"
  image?: string; // optional screenshot in /public
};

export const projects: Project[] = [
  {
    slug: "nyay-tech",
    title: "Nyay Tech",
    kicker: "Full-stack legal services platform",
    period: "Apr 2026 – Present",
    description:
      "A multi-role legal services platform covering matter management, workflow automation, document collection and approvals, billing, client views and real-time notifications.",
    highlights: [
      "Architected the React.js frontend for Client, Firm Admin and Firm Employee roles",
      "Built backend billing and real-time notification modules",
      "Mentored and reviewed two frontend developers",
    ],
    tags: ["React.js", "Node.js", "Express.js", "WebSockets", "JWT", "PostgreSQL"],
    liveUrl: "https://app.nyaytech.com/login",
    // repoUrl: "https://github.com/you/repo",
  },
  {
    slug: "sams-sigma",
    title: "SAMS Sigma",
    kicker: "Angular → React production migration",
    period: "Oct 2025 – Jun 2026",
    description:
      "A production frontend migration delivered by a two-engineer team: screens and reusable components rebuilt with React Hooks and a modular architecture.",
    highlights: [
      "Rebuilt application screens as reusable React components",
      "Tracked Lighthouse performance, accessibility and best-practice scores",
      "Resume-reported 98% Lighthouse performance improvement",
    ],
    tags: ["React.js", "TypeScript", "Redux", "Tailwind CSS", "Lighthouse"],
    liveUrl: "https://sams-sigma.com/app/login",
  },
  {
    slug: "pentagon-space",
    title: "Full Stack Java Applications",
    kicker: "Internship work · Pentagon Space",
    period: "Oct 2024 – Mar 2025",
    description:
      "Full-stack applications built with Java and MySQL with responsive React interfaces, delivered in Agile sprints alongside cross-functional teams.",
    highlights: [
      "Contributed to a 35% improvement in system performance",
      "Optimized SQL queries for faster responses",
      "Built responsive interfaces with React.js, HTML, CSS and JavaScript",
    ],
    tags: ["Java", "MySQL", "React.js", "JavaScript", "SQL"],
  },
  // ➜ Add more projects by copying a block above.
];

export const stats = [
  { value: "98%", label: "Lighthouse performance improvement, SAMS Sigma" },
  { value: "2+", label: "Years of professional experience" },
  { value: "2", label: "Production-grade products delivered and live" },
  { value: "2", label: "Interns mentored and code-reviewed" },
];

export const experience = [
  {
    company: "DIATOZ Solutions Pvt. Ltd.",
    role: "Software Development Engineer",
    place: "Bengaluru, India",
    period: "Oct 2025 – Present",
    points: [
      "Architected and developed the React.js frontend of Nyay Tech, delivering six core workflows across Client, Firm Admin and Firm Employee roles.",
      "Engineered backend modules for billing and real-time notifications using Node.js, Express.js, WebSockets and PostgreSQL, including REST APIs and business logic.",
      "Led frontend development, mentoring and reviewing the work of two frontend developers/interns; structured the codebase with feature folders and reusable components.",
      "Worked directly with clients to clarify requirements and translate them into implementable product features.",
      "Led a two-engineer Angular-to-React.js migration of SAMS Sigma, improving Lighthouse performance by a resume-reported 98%.",
      "Delivered sprint goals across requirements, development, debugging, testing and deployment using Docker and CI/CD pipelines.",
    ],
  },
  {
    company: "Pentagon Space",
    role: "Full Stack Java Developer Intern",
    place: "Bengaluru, India",
    period: "Oct 2024 – Mar 2025",
    points: [
      "Developed full-stack applications using Java and MySQL, contributing to a 35% improvement in system performance.",
      "Built responsive interfaces using React.js, HTML, CSS and JavaScript, and optimized SQL queries for faster responses.",
      "Collaborated in Agile sprints with cross-functional teams and completed six months of Full Stack Java training.",
    ],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "Java", "SQL"] },
  { title: "Frontend", items: ["React.js", "React Hooks", "Redux", "Angular", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT Authentication", "J2EE", "Servlets", "JDBC", "JSP"] },
  { title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { title: "DevOps & tools", items: ["Docker", "CI/CD", "Git", "GitHub", "Postman", "Lighthouse"] },
  { title: "Practices", items: ["Agile/Scrum", "Code Reviews", "Performance Optimization", "Frontend Leadership"] },
];

export const education = {
  degree: "Bachelor of Engineering — Computer Science",
  school: "R R Institute of Technology · Bengaluru, India",
  period: "Jan 2021 – Jul 2025",
  score: "CGPA 8.41 / 10",
};

export const recognition = [
  { title: "Meta Front-End Developer Professional Certificate", by: "Coursera" },
  { title: "Cloud Computing", by: "NPTEL Swayam" },
  { title: "Google Analytics", by: "Google" },
  { title: "Extra Miler Award", by: "DIATOZ Solutions · Aug 2026" },
  { title: "First Prize — National Level Hackathon", by: "Award" },
  { title: "First Prize — Technical Presentation", by: "ICC Star International Conference" },
  { title: "Excellence Award", by: "College Curricular Activities" },
];

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];
