import type { IconName } from "./icons";
import antigravityLogo from "./assets/antigravity.png";

export const profile = {
  name: "Jhonard Aguilar",
  title: "Aspiring Software Engineer",
  location: "Maslog Danao City, Cebu",
  email: "jhonardaguilar010@gmail.com",
  github: "https://github.com/jhnrdv0",
  leetcode: "https://leetcode.com/u/jhnrd",
  resume: `${import.meta.env.BASE_URL}Aguilar_Jhonard_Resume.pdf`,
};

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "background", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export interface Stage {
  icon: IconName;
  title: string;
  chip: string;
  steps: { title: string; sub: string }[];
}

export const stages: Stage[] = [
  {
    icon: "react",
    title: "QuickCart",
    chip: "React + .NET",
    steps: [
      { title: "Design a versioned REST API", sub: "ASP.NET Core Web API with 63 endpoints and rate limiting." },
      { title: "Model the database", sub: "A 15-table SQL Server database behind JWT authentication." },
      { title: "Build the React storefront", sub: "Search, cart, checkout, order tracking, and an admin dashboard." },
    ],
  },
  {
    icon: "githubactions",
    title: "Release pipeline",
    chip: "GitHub Actions",
    steps: [
      { title: "Push to GitHub", sub: "Source control with Git for every project." },
      { title: "Run the GitHub Actions workflow", sub: "CI/CD builds the QuickCart API on every push." },
      { title: "Release to the cloud", sub: "Azure App Service for QuickCart. A Docker container for Railway on the warranty system." },
    ],
  },
  {
    icon: "nuget",
    title: "Quality checks",
    chip: "xUnit",
    steps: [
      { title: "Write the requirements", sub: "BRD, FRD, and SRS documents for QuickCart." },
      { title: "Run manual test cases", sub: "52 cases across 10 modules, tracked in a traceability matrix." },
      { title: "Write automated tests", sub: "xUnit tests on the StayVia hotel system." },
    ],
  },
];

export const coreTools: { icon: IconName; label: string }[] = [
  { icon: "dotnet", label: ".NET" },
  { icon: "react", label: "React" },
  { icon: "laravel", label: "Laravel" },
  { icon: "database", label: "SQL" },
];

export interface Tile {
  label: string;
  icon?: IconName;
  badge?: string; // letter tile for brands without an icon
  small?: boolean;
  image?: string;
  exploring?: boolean; // shows a dot: something I am improving right now
}

export const skillGroups: { title: string; tiles: Tile[] }[] = [
  {
    title: "Languages",
    tiles: [
      { label: "C#", icon: "csharp" },
      { label: "Java", icon: "java" },
      { label: "JavaScript", icon: "javascript" },
      { label: "TypeScript", icon: "typescript" },
      { label: "PHP", icon: "php" },
      { label: "SQL", icon: "database" },
      { label: "HTML5", icon: "html5" },
      { label: "CSS3", icon: "css3" },
    ],
  },
  {
    title: "Frameworks",
    tiles: [
      { label: ".NET", icon: "dotnet" },
      { label: "ASP.NET Web API", icon: "dotnet" },
      { label: "Blazor", icon: "blazor" },
      { label: "React", icon: "react" },
      { label: "Vue", icon: "vuedotjs" },
      { label: "Laravel", icon: "laravel" },
      { label: "Inertia.js", icon: "inertia" },
      { label: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Backend and data",
    tiles: [
      { label: "REST API", badge: "API", small: true },
      { label: "JWT", icon: "jsonwebtokens" },
      { label: "SQL Server", icon: "sqlserver" },
      { label: "MySQL", icon: "mysql" },
      { label: "SQLite", icon: "sqlite" },
      { label: "Postman", icon: "postman" },
    ],
  },
  {
    title: "Cloud and DevOps",
    tiles: [
      { label: "Microsoft Azure", icon: "azure", exploring: true },
      { label: "Docker", icon: "docker", exploring: true },
      { label: "GitHub Actions", icon: "githubactions", exploring: true },
      { label: "Railway", icon: "railway" },
      { label: "Git", icon: "git" },
      { label: "GitHub", icon: "github" },
      { label: "Cloudflare Pages", icon: "cloudflarepages" },
    ],
  },
  {
    title: "AI-assisted development",
    tiles: [
      { label: "Claude", icon: "claude" },
      { label: "OpenAI", icon: "openai" },
      { label: "DeepSeek", icon: "deepseek" },
      { label: "Antigravity", image: antigravityLogo },
    ],  
  },
];

export const professionalSkills = ["Problem solving", "Debugging", "Team collaboration"];

export type VizKind = "stack" | "roles" | "chart" | "game";

export interface Project {
  id: string,
  kind: string;
  name: string;
  summary: string;
  tags: string[];
  contribution: string[];
  link: string;
  activeLink: string,
  logo: "cart" | "hotel" | "warranty" | "leaf";
  viz: VizKind;
}

export const projects: Project[] = [
  {
    id: "qc",
    kind: "E-commerce · Team project · 2026",
    name: "QuickCart.",
    summary:
      "An e-commerce platform with a React storefront for product search, cart, checkout, and order tracking, plus an admin dashboard for catalog, inventory, vouchers, deals, and sales reports.",
    tags: ["React", "ASP.NET Core Web API", ".NET 10", "SQL Server", "JWT", "Azure"],
    contribution: [
      "My contribution: developed the React storefront and built the versioned REST API (63 endpoints, 15-table database) with rate limiting.",
      "Deployed to Azure App Service with GitHub Actions.",
    ],
    link: "https://github.com/jhnrdv0/quick-cart",
    activeLink: "https://quick-cart.wmsys.online/",
    logo: "cart",
    viz: "stack",
  },
  {
    id: "stayvia",
    kind: "Hotel operations · 2026",
    name: "StayVia.",
    summary:
      "A hotel booking and operations system for guests, front-desk staff, and administrators, covering room booking, payments, stays, service requests, and seasonal rates.",
    tags: ["C#", "Blazor Server", ".NET 10", "SQL Server", "QuestPDF"],
    contribution: [
      "My contribution: implemented cookie and Google OAuth authentication, role-based authorization, seasonal pricing, and CSV and PDF reports.",
      "Wrote xUnit tests.",
    ],
    link: "https://github.com/jhnrdv0/stayvia-cisco-lab",
    activeLink: "https://stayvia-gpcfacc3afdpcnhc.malaysiawest-01.azurewebsites.net/",
    logo: "hotel",
    viz: "roles",
  },
  {
    id: "wms",
    kind: "Business tool · 2026",
    name: "Warranty Monitoring System with Forecasting.",
    summary:
      "A warranty management system with inquiry handling and PDF invoices, plus risk scoring and three-month claim and repair-cost forecasts.",
    tags: ["PHP", "Laravel 12", "Vue 3", "Inertia.js", "MySQL", "Docker"],
    contribution: [
      "My contribution: built role-based access, policy-based authorization, Google login, and the forecasting features.",
      "Containerized with Docker for Railway deployment.",
    ],
    link: "https://github.com/jhnrdv0/wms-with-forecasting",
    activeLink: "https://wmsys.up.railway.app/",
    logo: "warranty",
    viz: "chart",
  },
  {
    id: "eco",
    kind: "Browser game · 2025",
    name: "EcoQuest: Save the Planet.",
    summary:
      "A browser-based environmental learning game with four interactive challenges: waste segregation, residual waste identification, a carbon budget, and a solar panel catcher.",
    tags: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "npm"],
    contribution: [
      "My contribution: built the landing page with category and level selection, the four game pages, and the UI styling.",
      "Four levels per game, with completed levels saved in the browser's localStorage, plus touch and keyboard controls.",
    ],
    link: "https://github.com/jhnrdv0/EcoQuest",
    activeLink: "https://eco-quest-psi.vercel.app/",
    logo: "leaf",
    viz: "game",
  },
];

export const background = [
  { label: "Education", bold: "Bachelor of Science in Information Technology.", text: " University of Cebu Lapu-Lapu and Mandaue. Expected graduation: 2029." },
  { label: "Experience", bold: "Academic projects, 2026.", text: " Built QuickCart, StayVia, a warranty monitoring system, and EcoQuest, working with REST APIs, SQL databases, authentication, and cloud deployment. Now improving my Docker, CI/CD, and cloud skills." },
  { label: "Achievements and activities", bold: "99 LeetCode problems solved,", text: " mostly in Java and C#, to practice coding and problem solving.", link: { href: profile.leetcode, text: "View profile ↗" } },
  { label: "Applied skills", bold: "MVC, Layered architecture, debugging, rate-limiting, API Versioning, scalability, and data structures and algorithms,", text: " used across my academic projects." },
];
