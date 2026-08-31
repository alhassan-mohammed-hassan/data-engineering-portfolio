import React, { useState, useEffect, useMemo, useRef } from "react";

/* ============================================================
   DATA LAYER — single source of truth.
   To update your portfolio, edit ONLY this section.
   Add a new skill/project/concept/etc. here and it will
   automatically show up in the right place, filters, and stats.
   ============================================================ */

const profile = {
  name: "Al-Hassan Mohammed Hassan",
  shortName: "Al-Hassan",
  title: "Aspiring Data Engineer",
  techLine: "SQL • Python • ETL • Data Pipelines • Cloud",
  background: "Electrical & Communications Engineering",
  location: "", // add your city
  email: "", // add your email
  linkedin: "https://www.linkedin.com/in/el-hassan-mohammed-09213b271",
  github: "https://github.com/alhassan-mohammed-hassan",
};

const currently = {
  learning: "SQL",
  focus: "Triggers & Indexes",
  next: "Python",
  building: "MoI Digital Reporting System",
};

// Status vocabulary used across Skills / Concepts / Labs.
// completed | current | used-in-project | familiar | planned
const statusLabel = {
  completed: "Completed",
  current: "Currently Learning",
  "used-in-project": "Used in Project",
  familiar: "Familiar / Exposure",
  planned: "Planned",
  "in-progress": "In Progress",
  "not-started": "Not Started",
};

const journey = [
  {
    year: "2025",
    title: "Started the Data Engineering path",
    description:
      "Moved from an Electrical & Communications Engineering background toward data engineering, joining the DEPI Data Engineering Track.",
    status: "completed",
    tech: [],
  },
  {
    year: "2026",
    title: "SQL — Triggers & Indexes",
    description: "Working through core SQL concepts, currently focused on triggers and indexing.",
    status: "current",
    tech: ["SQL"],
  },
  {
    year: "2026",
    title: "MoI Digital Reporting System",
    description: "Started the DEPI graduation project — a cloud-native reporting platform.",
    status: "current",
    tech: ["Azure", "FastAPI", "RAG", "Whisper"],
  },
  {
    year: "Next",
    title: "Python",
    description: "Identified as the next priority skill gap for the data engineering track.",
    status: "planned",
    tech: ["Python"],
  },
  {
    year: "Ongoing",
    title: "ETL & data pipelines",
    description: "Priority gap identified for the DEPI track — to be built through project work.",
    status: "planned",
    tech: ["ETL"],
  },
];

// Roadmap: statuses limited to completed | current | planned (broad progress view)
const roadmap = [
  {
    category: "Foundations",
    items: [
      { name: "SQL", status: "current" },
      { name: "Databases", status: "current" },
      { name: "Git", status: "planned" },
      { name: "Data Modeling", status: "planned" },
    ],
  },
  {
    category: "Programming",
    items: [
      { name: "Python", status: "planned" },
      { name: "Pandas", status: "planned" },
      { name: "APIs / FastAPI", status: "current", notes: "Used in the MoI project" },
    ],
  },
  {
    category: "Data Engineering",
    items: [
      { name: "ETL / ELT", status: "planned" },
      { name: "Data Pipelines", status: "planned" },
      { name: "Data Quality", status: "planned" },
    ],
  },
  {
    category: "Data Warehousing",
    items: [
      { name: "Data Warehouses", status: "planned" },
      { name: "Star Schema", status: "planned" },
      { name: "Data Lakes", status: "planned" },
    ],
  },
  {
    category: "Orchestration",
    items: [{ name: "Apache Airflow", status: "planned" }],
  },
  {
    category: "Big Data",
    items: [
      { name: "Apache Spark", status: "planned" },
      { name: "Kafka / Streaming", status: "planned" },
    ],
  },
  {
    category: "Cloud",
    items: [
      { name: "Azure", status: "current", notes: "Used in the MoI project" },
      { name: "AWS", status: "planned" },
      { name: "Google Cloud", status: "planned" },
    ],
  },
  {
    category: "DevOps",
    items: [
      { name: "Linux", status: "planned" },
      { name: "Docker", status: "planned" },
      { name: "Kubernetes", status: "planned" },
      { name: "Terraform", status: "planned" },
    ],
  },
];

const skills = [
  { name: "SQL", category: "SQL", status: "current", topics: ["Triggers", "Indexes"] },
  { name: "Databases", category: "Databases", status: "current", topics: [] },
  { name: "Python", category: "Programming", status: "planned", topics: [] },
  { name: "ETL", category: "Data Engineering", status: "planned", topics: [] },
  { name: "Apache Airflow", category: "Orchestration", status: "planned", topics: [] },
  { name: "Apache Spark", category: "Big Data", status: "planned", topics: [] },
  { name: "Azure", category: "Cloud", status: "used-in-project", topics: [], note: "Used in the MoI graduation project", project: "moi-reporting" },
  { name: "FastAPI", category: "Programming", status: "used-in-project", topics: [], project: "moi-reporting" },
  { name: "RAG Pipelines", category: "AI / Data Applications", status: "used-in-project", topics: [], project: "moi-reporting" },
  { name: "Whisper (voice transcription)", category: "AI / Data Applications", status: "used-in-project", topics: [], project: "moi-reporting" },
  { name: "Linux", category: "DevOps / Tools", status: "familiar", topics: [], note: "Studied through a structured technical report" },
  { name: "Docker", category: "DevOps / Tools", status: "familiar", topics: [], note: "Studied through a structured technical report" },
  { name: "Kubernetes", category: "DevOps / Tools", status: "familiar", topics: [], note: "Studied through a structured technical report" },
  { name: "Terraform", category: "DevOps / Tools", status: "familiar", topics: [], note: "Studied through a structured technical report" },
  { name: "AWS", category: "Cloud", status: "familiar", topics: [], note: "Studied through a structured technical report" },
];

const skillCategories = ["All", "SQL", "Databases", "Programming", "Data Engineering", "Data Warehousing", "Orchestration", "Big Data", "Cloud", "AI / Data Applications", "DevOps / Tools"];
const skillStatusFilters = [
  { label: "All", statuses: null },
  { label: "Completed", statuses: ["completed"] },
  { label: "Learning", statuses: ["current"] },
  { label: "Project Experience", statuses: ["used-in-project"] },
  { label: "Familiar", statuses: ["familiar"] },
  { label: "Planned", statuses: ["planned"] },
];

const projects = [
  {
    id: "moi-reporting",
    name: "MoI Digital Reporting System",
    description: "A cloud-native reporting platform using Azure, a RAG pipeline, Whisper transcription, and FastAPI.",
    role: "DEPI graduation project — built individually.",
    category: "Data Engineering",
    tech: ["Azure", "FastAPI", "RAG", "Whisper"],
    status: "in-progress",
    dateLabel: "2026 — DEPI graduation project",
    github: "",
    demo: "",
    featured: true,
    details: {
      problem: "",
      solution: "",
      architecture: "",
      role: "DEPI graduation project — built individually as part of the Data Engineering track.",
      challenges: "",
      learned: "",
      results: "",
      technologies: "Azure infrastructure, a RAG pipeline, Whisper voice transcription, and a FastAPI backend.",
      status: "In progress — technical report and defense materials underway.",
    },
  },
];

const concepts = [
  {
    name: "SQL Triggers",
    category: "SQL",
    explanation: "Database procedures that run automatically in response to certain events on a table.",
    status: "current",
    dateLearned: "2026",
    related: "SQL",
  },
  {
    name: "SQL Indexes",
    category: "SQL",
    explanation: "Structures that speed up data retrieval on a table at the cost of extra storage and write overhead.",
    status: "current",
    dateLearned: "2026",
    related: "SQL",
  },
];
const conceptCategories = ["All", "SQL", "Databases", "Data Engineering", "Data Warehousing", "Programming", "Cloud"];

const labs = []; // e.g. { title, date, description, technology, concept, status, link, learned }

const architecture = []; // e.g. { project, image, explanation, flow: ["Source","Ingestion",...] }

const milestones = [
  { title: "Started the Data Engineering journey", status: "completed", date: "2025" },
  { title: "Started the MoI Digital Reporting System (graduation project)", status: "in-progress", date: "2026" },
  { title: "Completed SQL fundamentals", status: "not-started" },
  { title: "First Python project", status: "not-started" },
  { title: "First ETL pipeline", status: "not-started" },
];

const courses = [
  {
    name: "DEPI Data Engineering Track",
    platform: "Digital Egypt Pioneers Initiative",
    status: "in-progress",
    startDate: "2026",
    endDate: "",
    certificate: "",
    link: "",
    topics: ["SQL", "Data Engineering"],
  },
];

const certificates = []; // e.g. { name, issuer, date, credentialUrl }

const learningLog = [
  { date: "2026", title: "Started SQL", description: "Began structured SQL learning within the DEPI track.", category: "SQL", technology: "SQL" },
  { date: "2026", title: "Triggers & Indexes", description: "Currently working through triggers and indexing in SQL.", category: "SQL", technology: "SQL" },
  { date: "2026", title: "Technical Learning Journey", description: "Completed a structured report covering Linux, Docker, Kubernetes, AWS, and Terraform.", category: "DevOps", technology: "Linux, Docker, Kubernetes, AWS, Terraform" },
];

const goals = {
  short: [
    { goal: "Finish core SQL", status: "in-progress" },
    { goal: "Start Python", status: "not-started" },
    { goal: "Progress the MoI graduation project", status: "in-progress" },
  ],
  long: [
    { goal: "Learn ETL & data pipelines", status: "not-started" },
    { goal: "Learn data warehousing", status: "not-started" },
    { goal: "Learn Airflow and Spark", status: "not-started" },
    { goal: "Build end-to-end data engineering projects", status: "not-started" },
  ],
};

const goalStatusLabel = { "not-started": "Not Started", "in-progress": "In Progress", completed: "Completed" };

/* ============================================================
   MOTION HELPERS
   Lightweight scroll-reveal built on IntersectionObserver only —
   no animation library. Everything respects prefers-reduced-motion.
   ============================================================ */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) { setInView(true); return; }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { setInView(true); obs.unobserve(el); } }),
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// Wraps any element so it fades/slides/scales in once when it enters the viewport.
// `delay` (ms) is used to stagger sibling cards.
function Reveal({ children, className = "", delay = 0, as: Tag = "div", ...rest }) {
  const [ref, inView] = useInView(0.15);
  return (
    <Tag ref={ref} className={`pf-reveal ${inView ? "visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

// Animates a number counting up to `target` once it enters the viewport.
function CountUp({ target, duration = 800, suffix = "" }) {
  const ref = useRef(null);
  const [value, setValue] = useState(prefersReducedMotion() ? target : 0);
  useEffect(() => {
    if (prefersReducedMotion()) { setValue(target); return; }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          obs.unobserve(el);
          const start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / duration, 1);
            setValue(Math.round(p * target));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{value}{suffix}</span>;
}

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [skillCategoryFilter, setSkillCategoryFilter] = useState("All");
  const [skillStatusFilter, setSkillStatusFilter] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [conceptFilter, setConceptFilter] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredSkills = useMemo(() => {
    const statusGroup = skillStatusFilters.find((f) => f.label === skillStatusFilter);
    return skills.filter((s) => {
      const catOk = skillCategoryFilter === "All" || s.category === skillCategoryFilter;
      const statusOk = !statusGroup?.statuses || statusGroup.statuses.includes(s.status);
      return catOk && statusOk;
    });
  }, [skillCategoryFilter, skillStatusFilter]);

  const projectCategories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProjects = useMemo(
    () => (projectFilter === "All" ? projects : projects.filter((p) => p.category === projectFilter)),
    [projectFilter]
  );

  const filteredConcepts = useMemo(
    () => (conceptFilter === "All" ? concepts : concepts.filter((c) => c.category === conceptFilter)),
    [conceptFilter]
  );

  const sortedLog = useMemo(() => [...learningLog].sort((a, b) => (a.date < b.date ? 1 : -1)), []);

  const roadmapProgress = useMemo(() => {
    const all = roadmap.flatMap((r) => r.items);
    const weight = { completed: 1, current: 0.5, planned: 0 };
    const total = all.reduce((sum, i) => sum + (weight[i.status] ?? 0), 0);
    return Math.round((total / all.length) * 100);
  }, []);

  const [roadmapRef, roadmapInView] = useInView(0.2);

  const stats = useMemo(
    () => ({
      projects: projects.length,
      skillsCompleted: skills.filter((s) => s.status === "completed").length,
      skillsLearning: skills.filter((s) => s.status === "current").length,
      concepts: concepts.length,
      courses: courses.length,
    }),
    []
  );

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toLowerCase();
    const results = [];
    skills.forEach((s) => {
      const inName = s.name.toLowerCase().includes(q);
      const inTopics = (s.topics || []).some((t) => t.toLowerCase().includes(q));
      if (inName || inTopics) results.push({ type: "Skill", label: s.name, target: "skills" });
    });
    projects.forEach((p) => p.name.toLowerCase().includes(q) && results.push({ type: "Project", label: p.name, target: "projects" }));
    concepts.forEach((c) => c.name.toLowerCase().includes(q) && results.push({ type: "Concept", label: c.name, target: "concepts" }));
    courses.forEach((c) => c.name.toLowerCase().includes(q) && results.push({ type: "Course", label: c.name, target: "courses" }));
    learningLog.forEach((l) => l.title.toLowerCase().includes(q) && results.push({ type: "Log", label: l.title, target: "log" }));
    labs.forEach((l) => l.title?.toLowerCase().includes(q) && results.push({ type: "Lab", label: l.title, target: "lab" }));
    return results.slice(0, 12);
  }, [query]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setMoreOpen(false);
    setSearchOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const mainNav = [
    ["home", "Home"],
    ["about", "About"],
    ["journey", "Journey"],
    ["skills", "Skills"],
    ["projects", "Projects"],
    ["roadmap", "Roadmap"],
  ];
  const moreNav = [
    ["concepts", "Technical Concepts"],
    ["lab", "Lab"],
    ["architecture", "Architecture"],
    ["courses", "Courses & Certificates"],
    ["log", "Learning Log"],
    ["milestones", "Milestones"],
    ["goals", "Goals"],
    ["contact", "Contact"],
  ];
  const allNavFlat = [...mainNav, ...moreNav];

  return (
    <div data-theme={theme} className="pf-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

        .pf-root {
          --bg-dark: #0F1417; --surface-dark: #161C20; --border-dark: #2A3238;
          --text-dark: #E7ECEE; --muted-dark: #8B979E;
          --bg-light: #F7F8F6; --surface-light: #FFFFFF; --border-light: #DDE3E1;
          --text-light: #16201F; --muted-light: #5C6B6A;
          --accent: #4FB8AE; --accent-strong: #2F8F86; --amber: #E0A458;
          font-family: 'Inter', -apple-system, sans-serif;
        }
        .pf-root[data-theme='dark'] { --bg: var(--bg-dark); --surface: var(--surface-dark); --border: var(--border-dark); --text: var(--text-dark); --muted: var(--muted-dark); }
        .pf-root[data-theme='light'] { --bg: var(--bg-light); --surface: var(--surface-light); --border: var(--border-light); --text: var(--text-light); --muted: var(--muted-light); }

        .pf-root { background: var(--bg); color: var(--text); min-height: 100vh; transition: background .2s, color .2s; }
        .pf-root h1, .pf-root h2, .pf-root h3 { font-family: 'Space Grotesk', sans-serif; letter-spacing: -0.01em; margin: 0; }
        .pf-root a { color: inherit; }
        .pf-root button { font-family: inherit; }
        .pf-root :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        .pf-wrap { max-width: 880px; margin: 0 auto; padding: 0 24px; }
        .pf-section { padding: 72px 0; border-top: 1px solid var(--border); }
        .pf-eyebrow { color: var(--accent); font-size: 13px; font-weight: 600; margin-bottom: 8px; }
        .pf-muted { color: var(--muted); }

        .pf-nav { position: sticky; top: 0; z-index: 30; background: color-mix(in srgb, var(--bg) 88%, transparent); backdrop-filter: blur(8px); border-bottom: 1px solid var(--border); }
        .pf-nav-inner { max-width: 880px; margin: 0 auto; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
        .pf-nav-links { display: flex; gap: 20px; list-style: none; margin: 0; padding: 0; align-items: center; position: relative; }
        .pf-nav-links button { background: none; border: none; color: var(--muted); font-size: 14px; cursor: pointer; padding: 4px 0; }
        .pf-nav-links button:hover, .pf-nav-links button:focus-visible { color: var(--text); }
        .pf-more-wrap { position: relative; }
        .pf-more-menu { position: absolute; top: 28px; left: 0; background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 6px; min-width: 190px; box-shadow: 0 8px 24px rgba(0,0,0,0.2); }
        .pf-more-menu button { display: block; width: 100%; text-align: left; padding: 8px 10px; border-radius: 5px; font-size: 13px; }
        .pf-more-menu button:hover { background: var(--bg); color: var(--text); }
        .pf-icon-btn { border: 1px solid var(--border); background: var(--surface); color: var(--text); border-radius: 6px; padding: 6px 10px; cursor: pointer; font-size: 13px; }
        .pf-hamburger { display: none; background: none; border: 1px solid var(--border); border-radius: 6px; padding: 6px 10px; color: var(--text); cursor: pointer; }
        .pf-mobile-menu { display: none; flex-direction: column; gap: 4px; padding: 12px 24px 16px; border-bottom: 1px solid var(--border); }
        .pf-mobile-menu button { text-align: left; background: none; border: none; color: var(--text); padding: 10px 0; font-size: 15px; cursor: pointer; border-bottom: 1px solid var(--border); }
        @media (max-width: 720px) {
          .pf-nav-links { display: none; }
          .pf-hamburger { display: inline-block; }
          .pf-mobile-menu.open { display: flex; }
        }

        .pf-search-panel { max-width: 880px; margin: 0 auto; padding: 12px 24px 16px; border-bottom: 1px solid var(--border); }
        .pf-search-input { width: 100%; background: var(--surface); border: 1px solid var(--border); border-radius: 6px; padding: 10px 12px; color: var(--text); font-size: 14px; }
        .pf-search-results { margin-top: 10px; display: flex; flex-direction: column; gap: 2px; }
        .pf-search-result { display: flex; justify-content: space-between; padding: 8px 10px; border-radius: 6px; cursor: pointer; font-size: 13px; }
        .pf-search-result:hover { background: var(--surface); }
        .pf-search-result .type { color: var(--muted); font-size: 11px; }

        .pf-hero { padding: 80px 0 56px; position: relative; }
        .pf-hero::before {
          content: ""; position: absolute; top: -80px; right: -10%; width: 420px; height: 420px;
          background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
          opacity: 0.06; filter: blur(10px); pointer-events: none; z-index: 0;
          animation: pf-drift 14s ease-in-out infinite alternate;
        }
        .pf-hero > * { position: relative; z-index: 1; }
        @keyframes pf-drift { 0% { transform: translate(0, 0); } 100% { transform: translate(-24px, 20px); } }
        .pf-hero h1 { font-size: clamp(32px, 5.2vw, 50px); line-height: 1.12; font-weight: 700; letter-spacing: -0.02em; }
        .pf-tech-line { margin-top: 10px; font-size: 14px; color: var(--accent); font-weight: 500; letter-spacing: 0.01em; }
        .pf-hero p.lede { font-size: 17px; color: var(--muted); max-width: 60ch; margin-top: 16px; line-height: 1.6; }
        .pf-social-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 24px; }
        .pf-social-btn {
          display: inline-flex; align-items: center; gap: 7px; border: 1px solid var(--border); background: var(--surface);
          color: var(--text); text-decoration: none; font-size: 14px; font-weight: 500; border-radius: 6px; padding: 9px 16px;
          transition: transform .2s ease, border-color .2s ease, background .2s ease;
        }
        .pf-social-btn:hover { transform: translateY(-2px); border-color: var(--accent); color: var(--accent); }
        .pf-btn-row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 18px; }
        .pf-btn { border-radius: 6px; padding: 10px 18px; font-size: 14px; font-weight: 500; cursor: pointer; border: 1px solid var(--border); }
        .pf-btn-primary { background: var(--accent); border-color: var(--accent); color: #06201D; }
        .pf-btn-secondary { background: transparent; color: var(--text); }
        .pf-link-row { display: flex; gap: 18px; margin-top: 22px; font-size: 14px; flex-wrap: wrap; }
        .pf-link-row a { color: var(--muted); text-decoration: none; border-bottom: 1px solid transparent; }
        .pf-link-row a:hover { color: var(--accent); border-color: var(--accent); }

        .pf-pipeline { display: flex; align-items: center; gap: 6px; margin-top: 48px; overflow-x: auto; padding-bottom: 8px; position: relative; }
        .pf-pipe-node {
          flex: 0 0 auto; border: 1px solid var(--border); background: var(--surface); border-radius: 6px; padding: 10px 14px;
          font-size: 12px; color: var(--muted); white-space: nowrap; position: relative; z-index: 1;
          animation: pf-node-float 4.5s ease-in-out infinite;
        }
        @keyframes pf-node-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        .pf-pipe-arrow { color: var(--border); flex: 0 0 auto; position: relative; overflow: hidden; width: 20px; text-align: center; }
        .pf-pipe-arrow::before {
          content: ""; position: absolute; top: 50%; left: -8px; width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent); transform: translateY(-50%);
          animation: pf-flow 2.4s ease-in-out infinite;
        }
        .pf-pipe-arrow:nth-child(4)::before { animation-delay: .3s; }
        .pf-pipe-arrow:nth-child(6)::before { animation-delay: .6s; }
        .pf-pipe-arrow:nth-child(8)::before { animation-delay: .9s; }
        .pf-pipe-arrow:nth-child(10)::before { animation-delay: 1.2s; }
        @keyframes pf-flow { 0% { left: -8px; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { left: 28px; opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .pf-pipe-arrow::before { animation: none; opacity: 0; } }

        .pf-currently { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
        .pf-currently-cell { background: var(--surface); padding: 18px; border-top: 2px solid var(--accent); transition: transform .25s ease, background .25s ease; animation: pf-float 6s ease-in-out infinite; }
        .pf-currently-cell:hover { transform: translateY(-3px); background: color-mix(in srgb, var(--surface) 85%, var(--accent) 15%); animation-play-state: paused; }
        .pf-currently-cell .k { font-size: 11px; color: var(--muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; }
        .pf-currently-cell .v { font-size: 17px; font-weight: 700; }
        @media (max-width: 640px) { .pf-currently { grid-template-columns: 1fr 1fr; } }

        .pf-dashboard { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 8px; overflow: hidden; margin-top: 24px; }
        .pf-dash-cell { background: var(--surface); padding: 18px; transition: transform .25s ease, background .25s ease; animation: pf-float 6.5s ease-in-out infinite; }
        .pf-dash-cell:hover { transform: translateY(-3px); background: color-mix(in srgb, var(--surface) 85%, var(--accent) 15%); animation-play-state: paused; }
        .pf-dash-cell .num { font-size: 26px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; }
        .pf-dash-cell .label { font-size: 12px; color: var(--muted); margin-top: 2px; }
        .pf-currently-cell:nth-child(2), .pf-dash-cell:nth-child(2) { animation-delay: .4s; }
        .pf-currently-cell:nth-child(3), .pf-dash-cell:nth-child(3) { animation-delay: .8s; }
        .pf-currently-cell:nth-child(4), .pf-dash-cell:nth-child(4) { animation-delay: 1.2s; }
        .pf-dash-cell:nth-child(5) { animation-delay: 1.6s; }
        .pf-dash-cell:nth-child(6) { animation-delay: 2s; }
        @keyframes pf-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @media (max-width: 640px) { .pf-dashboard { grid-template-columns: 1fr 1fr; } }

        .pf-stats { display: flex; gap: 36px; flex-wrap: wrap; margin-top: 8px; }
        .pf-stat .num { font-size: 30px; font-weight: 600; font-family: 'Space Grotesk', sans-serif; }
        .pf-stat .label { font-size: 13px; color: var(--muted); }

        .pf-timeline { position: relative; margin-top: 32px; padding-left: 28px; border-left: 2px solid var(--border); }
        .pf-timeline-item { position: relative; padding-bottom: 32px; }
        .pf-timeline-item:last-child { padding-bottom: 0; }
        .pf-timeline-dot { position: absolute; left: -34px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: var(--border); border: 2px solid var(--bg); }
        .pf-timeline-item[data-status='current'] .pf-timeline-dot { background: var(--accent); }
        .pf-timeline-item[data-status='completed'] .pf-timeline-dot { background: var(--muted); }
        .pf-timeline-year { font-size: 12px; color: var(--accent); font-weight: 600; margin-bottom: 4px; }
        .pf-timeline-item h3 { font-size: 17px; margin-bottom: 4px; }
        .pf-timeline-item p { color: var(--muted); font-size: 14px; margin: 0; }

        .pf-badge { display: inline-block; font-size: 11px; padding: 3px 8px; border-radius: 4px; border: 1px solid var(--border); color: var(--muted); }
        .pf-badge[data-status='current'] { color: var(--accent); border-color: var(--accent); }
        .pf-badge[data-status='completed'] { color: var(--text); }
        .pf-badge[data-status='in-progress'] { color: var(--amber); border-color: var(--amber); }
        .pf-badge[data-status='used-in-project'] { color: var(--amber); border-color: var(--amber); }
        .pf-badge[data-status='familiar'] { color: var(--muted); }

        .pf-filter-row { display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0; }
        .pf-filter-btn { border: 1px solid var(--border); background: transparent; color: var(--muted); border-radius: 20px; padding: 6px 14px; font-size: 13px; cursor: pointer; }
        .pf-filter-btn.active { background: var(--text); color: var(--bg); border-color: var(--text); }
        .pf-filter-label { font-size: 11px; color: var(--muted); margin-top: 12px; }

        .pf-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        @media (max-width: 720px) { .pf-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .pf-grid { grid-template-columns: 1fr; } }
        .pf-card { border: 1px solid var(--border); border-radius: 8px; padding: 16px; background: var(--surface); transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
        .pf-card:hover { transform: translateY(-3px); border-color: var(--accent); box-shadow: 0 8px 20px rgba(0,0,0,0.12); }
        .pf-card h4 { font-size: 15px; margin-bottom: 6px; }
        .pf-card .note { font-size: 12px; color: var(--muted); margin-top: 6px; }
        .pf-topic-list { margin: 8px 0 0; padding-left: 16px; font-size: 12px; color: var(--muted); line-height: 1.6; }

        .pf-project-card { border: 1px solid var(--border); border-radius: 8px; padding: 22px; background: var(--surface); margin-bottom: 16px; cursor: pointer; transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease; }
        .pf-project-card:hover, .pf-project-card:focus-visible { transform: translateY(-3px); border-color: var(--accent); box-shadow: 0 10px 24px rgba(0,0,0,0.14); }
        .pf-project-card.featured { border-color: var(--accent); border-width: 1.5px; padding: 26px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
        .pf-project-card .featured-tag { font-size: 11px; color: var(--accent); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 8px; }
        .pf-project-card h3 { font-size: 19px; margin-bottom: 6px; }
        .pf-project-card .desc { color: var(--muted); font-size: 14px; line-height: 1.6; margin: 10px 0 14px; }
        .pf-tags { display: flex; gap: 6px; flex-wrap: wrap; }
        .pf-tag { font-size: 11px; border: 1px solid var(--border); border-radius: 4px; padding: 3px 8px; color: var(--muted); }
        .pf-empty { border: 1px dashed var(--border); border-radius: 8px; padding: 32px; text-align: center; color: var(--muted); font-size: 14px; }

        .pf-reveal { opacity: 0; transform: translateY(16px) scale(0.98); transition: opacity .6s ease, transform .6s ease; }
        .pf-reveal.visible { opacity: 1; transform: translateY(0) scale(1); }


        .pf-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 50; }
        .pf-modal { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; max-width: 560px; width: 100%; padding: 28px; max-height: 80vh; overflow-y: auto; }
        .pf-modal h3 { font-size: 22px; margin-bottom: 10px; }
        .pf-modal-close { float: right; background: none; border: 1px solid var(--border); border-radius: 6px; color: var(--text); cursor: pointer; padding: 4px 10px; }
        .pf-modal-row { margin-top: 14px; }
        .pf-modal-row .k { font-size: 12px; color: var(--muted); margin-bottom: 3px; }
        .pf-modal-links { display: flex; gap: 10px; margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border); flex-wrap: wrap; }

        .pf-roadmap-header { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
        .pf-progress-track { height: 6px; background: var(--border); border-radius: 4px; overflow: hidden; margin-top: 10px; }
        .pf-progress-fill { height: 100%; background: var(--accent); border-radius: 4px; transition: width 1.1s cubic-bezier(.22,.9,.3,1); }
        .pf-roadmap-col h4 { font-size: 13px; color: var(--muted); margin-bottom: 10px; }
        .pf-roadmap-item { display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 14px; transition: transform .2s ease, padding-left .2s ease; }
        .pf-roadmap-item:hover { transform: translateX(2px); }
        .pf-roadmap-item:last-child { border-bottom: none; }
        .pf-roadmap-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; margin-top: 24px; }
        @media (max-width: 720px) { .pf-roadmap-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .pf-roadmap-grid { grid-template-columns: 1fr; } }

        .pf-log-item { display: flex; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--border); }
        .pf-log-item:last-child { border-bottom: none; }
        .pf-log-date { flex: 0 0 70px; font-size: 12px; color: var(--muted); }
        .pf-log-item h4 { font-size: 14px; margin-bottom: 3px; }
        .pf-log-item p { font-size: 13px; color: var(--muted); margin: 0; }

        .pf-goals-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 20px; }
        @media (max-width: 560px) { .pf-goals-grid { grid-template-columns: 1fr; } }
        .pf-goal-item { display: flex; justify-content: space-between; align-items: center; padding: 9px 0; border-bottom: 1px solid var(--border); font-size: 14px; color: var(--muted); }
        .pf-goal-item:last-child { border-bottom: none; }

        .pf-milestone-list { margin-top: 20px; display: flex; flex-direction: column; gap: 10px; }
        .pf-milestone-item { display: flex; align-items: center; gap: 12px; border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; background: var(--surface); transition: transform .25s ease, border-color .25s ease; }
        .pf-milestone-item:hover { transform: translateY(-2px); border-color: var(--accent); }
        .pf-milestone-mark { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--border); flex: 0 0 auto; }
        .pf-milestone-item[data-status='completed'] .pf-milestone-mark { background: var(--accent); border-color: var(--accent); }
        .pf-milestone-item[data-status='in-progress'] .pf-milestone-mark { border-color: var(--amber); }

        .pf-footer { padding: 40px 24px; text-align: center; font-size: 13px; color: var(--muted); border-top: 1px solid var(--border); }

        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
      `}</style>

      {/* NAV */}
      <nav className="pf-nav">
        <div className="pf-nav-inner">
          <button onClick={() => scrollTo("home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <strong style={{ fontFamily: "'Space Grotesk', sans-serif", color: "var(--text)" }}>{profile.shortName}</strong>
          </button>
          <ul className="pf-nav-links">
            {mainNav.map(([id, label]) => (
              <li key={id}>
                <button onClick={() => scrollTo(id)}>{label}</button>
              </li>
            ))}
            <li className="pf-more-wrap">
              <button onClick={() => setMoreOpen(!moreOpen)} aria-expanded={moreOpen}>More ▾</button>
              {moreOpen && (
                <div className="pf-more-menu">
                  {moreNav.map(([id, label]) => (
                    <button key={id} onClick={() => scrollTo(id)}>{label}</button>
                  ))}
                </div>
              )}
            </li>
          </ul>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="pf-icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">⌕</button>
            <button className="pf-icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button className="pf-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">☰</button>
          </div>
        </div>
        {searchOpen && (
          <div className="pf-search-panel">
            <input
              autoFocus
              className="pf-search-input"
              placeholder="Search skills, projects, concepts, courses, log entries..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query.trim() && (
              <div className="pf-search-results">
                {searchResults.length === 0 ? (
                  <div className="pf-muted" style={{ fontSize: 13, padding: "8px 10px" }}>No matches.</div>
                ) : (
                  searchResults.map((r, i) => (
                    <div className="pf-search-result" key={i} onClick={() => { scrollTo(r.target); setQuery(""); }}>
                      <span>{r.label}</span>
                      <span className="type">{r.type}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
        <div className={`pf-mobile-menu ${menuOpen ? "open" : ""}`}>
          {allNavFlat.map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <header id="home" className="pf-hero pf-wrap">
        <div className="pf-eyebrow">{profile.title}</div>
        <h1>{profile.name}</h1>
        <div className="pf-tech-line">{profile.techLine}</div>
        <p className="lede">
          This site documents my journey toward becoming a data engineer — databases, programming, data
          pipelines, and continuous hands-on learning, coming from a background in {profile.background}.
          I'm early in this path and actively building practical experience through structured learning
          and real projects.
        </p>
        <div className="pf-social-row">
          {profile.github && (
            <a className="pf-social-btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          )}
          <a className="pf-social-btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.email && <a className="pf-social-btn" href={`mailto:${profile.email}`}>Email</a>}
        </div>
        <div className="pf-btn-row">
          <button className="pf-btn pf-btn-primary" onClick={() => scrollTo("journey")}>Explore my journey</button>
          <button className="pf-btn pf-btn-secondary" onClick={() => scrollTo("projects")}>View projects</button>
        </div>

        <div className="pf-pipeline" aria-hidden="true">
          {["Data Source", "Ingestion", "Processing", "Storage", "Data Warehouse", "Analytics"].map((n, i, arr) => (
            <React.Fragment key={n}>
              <div className="pf-pipe-node" style={{ animationDelay: `${i * 0.3}s` }}>{n}</div>
              {i < arr.length - 1 && <span className="pf-pipe-arrow">→</span>}
            </React.Fragment>
          ))}
        </div>
      </header>

      {/* CURRENTLY */}
      <section className="pf-wrap" style={{ paddingBottom: 40 }}>
        <div className="pf-currently">
          <Reveal className="pf-currently-cell" delay={0}><div className="k">Learning</div><div className="v">{currently.learning}</div></Reveal>
          <Reveal className="pf-currently-cell" delay={70}><div className="k">Focus</div><div className="v">{currently.focus}</div></Reveal>
          <Reveal className="pf-currently-cell" delay={140}><div className="k">Next</div><div className="v">{currently.next}</div></Reveal>
          <Reveal className="pf-currently-cell" delay={210}><div className="k">Building</div><div className="v">{currently.building}</div></Reveal>
        </div>
      </section>

      {/* ABOUT + DASHBOARD */}
      <section id="about" className="pf-section pf-wrap">
        <div className="pf-eyebrow">About</div>
        <h2 style={{ fontSize: 26, marginBottom: 16 }}>From engineering to data</h2>
        <p className="pf-muted" style={{ lineHeight: 1.75, maxWidth: "62ch" }}>
          My background is in {profile.background}, where I worked with systems, circuits, and
          communications fundamentals. That engineering foundation is what's pulling me toward data
          engineering now — I'm drawn to the same kind of problem: moving information reliably from one
          system to another. I'm currently building that path through the DEPI Data Engineering Track,
          starting with SQL and databases, with Python next. I'd rather learn by building — working
          through real projects — than collect theory without applying it. I'm early in this path and
          this site is here to track that honestly as it progresses.
        </p>

        <div className="pf-eyebrow" style={{ marginTop: 40 }}>Learning Dashboard</div>
        <div className="pf-dashboard">
          <Reveal className="pf-dash-cell" delay={0}><div className="num"><CountUp target={stats.projects} /></div><div className="label">Projects</div></Reveal>
          <Reveal className="pf-dash-cell" delay={60}><div className="num"><CountUp target={stats.skillsCompleted} /></div><div className="label">Skills completed</div></Reveal>
          <Reveal className="pf-dash-cell" delay={120}><div className="num"><CountUp target={stats.skillsLearning} /></div><div className="label">Currently learning</div></Reveal>
          <Reveal className="pf-dash-cell" delay={180}><div className="num"><CountUp target={stats.concepts} /></div><div className="label">Technical concepts</div></Reveal>
          <Reveal className="pf-dash-cell" delay={240}><div className="num"><CountUp target={stats.courses} /></div><div className="label">Courses</div></Reveal>
          <Reveal className="pf-dash-cell" delay={300}><div className="num"><CountUp target={roadmapProgress} suffix="%" /></div><div className="label">Roadmap progress</div></Reveal>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Journey</div>
        <h2 style={{ fontSize: 26 }}>Data engineering journey</h2>
        <div className="pf-timeline">
          {journey.map((j, i) => (
            <Reveal as="div" className="pf-timeline-item" data-status={j.status} key={j.title} delay={i * 90}>
              <div className="pf-timeline-dot" />
              <div className="pf-timeline-year">{j.year}</div>
              <h3>{j.title}</h3>
              <p>{j.description}</p>
              <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                <span className="pf-badge" data-status={j.status}>{statusLabel[j.status]}</span>
                {j.tech.map((t) => <span className="pf-tag" key={t}>{t}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Skills</div>
        <h2 style={{ fontSize: 26 }}>What I'm working with</h2>
        <div className="pf-filter-label">Category</div>
        <div className="pf-filter-row">
          {skillCategories.map((c) => (
            <button key={c} className={`pf-filter-btn ${skillCategoryFilter === c ? "active" : ""}`} onClick={() => setSkillCategoryFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="pf-filter-label">Status</div>
        <div className="pf-filter-row">
          {skillStatusFilters.map((f) => (
            <button key={f.label} className={`pf-filter-btn ${skillStatusFilter === f.label ? "active" : ""}`} onClick={() => setSkillStatusFilter(f.label)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="pf-grid">
          {filteredSkills.map((s, i) => (
            <Reveal as="div" className="pf-card" key={s.name} delay={(i % 6) * 50}>
              <h4>{s.name}</h4>
              <span className="pf-badge" data-status={s.status}>{statusLabel[s.status]}</span>
              {s.note && <div className="note">{s.note}</div>}
              {s.topics && s.topics.length > 0 && (
                <ul className="pf-topic-list">
                  {s.topics.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Projects</div>
        <h2 style={{ fontSize: 26 }}>What I'm building</h2>
        <div className="pf-filter-row">
          {projectCategories.map((c) => (
            <button key={c} className={`pf-filter-btn ${projectFilter === c ? "active" : ""}`} onClick={() => setProjectFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        {filteredProjects.length === 0 ? (
          <div className="pf-empty">Currently building my first data engineering projects.</div>
        ) : (
          filteredProjects.map((p, i) => (
            <Reveal as="div" className={`pf-project-card ${p.featured ? "featured" : ""}`} key={p.id} delay={i * 90} onClick={() => setActiveProject(p)} role="button" tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveProject(p)}>
              {p.featured && <div className="featured-tag">Main Project</div>}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 12 }}>
                <h3>{p.name}</h3>
                <span className="pf-badge" data-status={p.status}>{statusLabel[p.status]}</span>
              </div>
              <div className="pf-muted" style={{ fontSize: 12 }}>{p.dateLabel}</div>
              <p className="desc">{p.description}</p>
              {p.role && <div className="pf-muted" style={{ fontSize: 12, marginBottom: 10 }}>Role: {p.role}</div>}
              <div className="pf-tags">{p.tech.map((t) => <span className="pf-tag" key={t}>{t}</span>)}</div>
            </Reveal>
          ))
        )}
      </section>

      {/* TECHNICAL CONCEPTS */}
      <section id="concepts" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Technical Concepts</div>
        <h2 style={{ fontSize: 26 }}>Concepts I actually understand</h2>
        <p className="pf-muted" style={{ marginTop: 8 }}>Not just tools I've touched — concepts I can explain.</p>
        <div className="pf-filter-row">
          {conceptCategories.map((c) => (
            <button key={c} className={`pf-filter-btn ${conceptFilter === c ? "active" : ""}`} onClick={() => setConceptFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        {filteredConcepts.length === 0 ? (
          <div className="pf-empty">Concepts will be added here as I learn and can explain them.</div>
        ) : (
          <div className="pf-grid">
            {filteredConcepts.map((c, i) => (
              <Reveal as="div" className="pf-card" key={c.name} delay={i * 60}>
                <h4>{c.name}</h4>
                <span className="pf-badge" data-status={c.status}>{statusLabel[c.status]}</span>
                <p className="pf-muted" style={{ fontSize: 13, marginTop: 8, lineHeight: 1.5 }}>{c.explanation}</p>
                <div className="note">{c.dateLearned}</div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* DATA ENGINEERING LAB */}
      <section id="lab" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Lab</div>
        <h2 style={{ fontSize: 26 }}>Data engineering lab</h2>
        <p className="pf-muted" style={{ marginTop: 8 }}>Small experiments and exercises that aren't full projects yet.</p>
        {labs.length === 0 ? (
          <div className="pf-empty" style={{ marginTop: 20 }}>Experiments will be added here as I build them.</div>
        ) : (
          <div className="pf-grid" style={{ marginTop: 20 }}>
            {labs.map((l) => (
              <div className="pf-card" key={l.title}>
                <h4>{l.title}</h4>
                <span className="pf-badge" data-status={l.status}>{statusLabel[l.status]}</span>
                <p className="pf-muted" style={{ fontSize: 13, marginTop: 8 }}>{l.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ARCHITECTURE GALLERY */}
      <section id="architecture" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Architecture</div>
        <h2 style={{ fontSize: 26 }}>Architecture gallery</h2>
        <p className="pf-muted" style={{ marginTop: 8 }}>Diagrams from real projects, added as they're documented.</p>
        {architecture.length === 0 ? (
          <div className="pf-empty" style={{ marginTop: 20 }}>Architecture diagrams will appear here once documented.</div>
        ) : (
          <div className="pf-grid" style={{ marginTop: 20 }}>
            {architecture.map((a, i) => (
              <div className="pf-card" key={i}>
                <h4>{a.project}</h4>
                <p className="pf-muted" style={{ fontSize: 13, marginTop: 8 }}>{a.explanation}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="pf-section pf-wrap" ref={roadmapRef}>
        <div className="pf-eyebrow">Roadmap</div>
        <div className="pf-roadmap-header">
          <h2 style={{ fontSize: 26 }}>The full path ahead</h2>
          <span className="pf-muted" style={{ fontSize: 13 }}><CountUp target={roadmapProgress} suffix="% underway" /></span>
        </div>
        <div className="pf-progress-track"><div className="pf-progress-fill" style={{ width: roadmapInView ? `${roadmapProgress}%` : "0%" }} /></div>
        <div className="pf-roadmap-grid">
          {roadmap.map((r, ci) => (
            <Reveal as="div" className="pf-roadmap-col" key={r.category} delay={ci * 80}>
              <h4>{r.category}</h4>
              {r.items.map((i) => (
                <div className="pf-roadmap-item" key={i.name}>
                  <span>{i.name}</span>
                  <span className="pf-badge" data-status={i.status}>{statusLabel[i.status]}</span>
                </div>
              ))}
            </Reveal>
          ))}
        </div>
      </section>

      {/* COURSES & CERTIFICATES */}
      <section id="courses" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Courses & Certificates</div>
        <h2 style={{ fontSize: 26 }}>Courses & study tracks</h2>
        <div className="pf-grid" style={{ marginTop: 20 }}>
          {courses.map((c, i) => (
            <Reveal as="div" className="pf-card" key={c.name} delay={i * 60}>
              <h4>{c.name}</h4>
              <div className="pf-muted" style={{ fontSize: 12, marginBottom: 8 }}>{c.platform} — {c.startDate}{c.endDate ? ` – ${c.endDate}` : ""}</div>
              <span className="pf-badge" data-status={c.status}>{statusLabel[c.status]}</span>
              {c.topics && c.topics.length > 0 && (
                <div className="pf-tags" style={{ marginTop: 8 }}>
                  {c.topics.map((t) => <span className="pf-tag" key={t}>{t}</span>)}
                </div>
              )}
            </Reveal>
          ))}
        </div>
        <div className="pf-eyebrow" style={{ marginTop: 36 }}>Certificates</div>
        {certificates.length === 0 ? (
          <div className="pf-empty" style={{ marginTop: 12 }}>Certificates will appear here as I complete them.</div>
        ) : (
          <div className="pf-grid" style={{ marginTop: 12 }}>
            {certificates.map((c, i) => (
              <div className="pf-card" key={i}>
                <h4>{c.name}</h4>
                <div className="note">{c.issuer} — {c.date}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* LEARNING LOG */}
      <section id="log" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Log</div>
        <h2 style={{ fontSize: 26 }}>Learning log</h2>
        <div style={{ marginTop: 20 }}>
          {sortedLog.map((l) => (
            <div className="pf-log-item" key={l.title}>
              <div className="pf-log-date">{l.date}</div>
              <div><h4>{l.title}</h4><p>{l.description}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* MILESTONES */}
      <section id="milestones" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Milestones</div>
        <h2 style={{ fontSize: 26 }}>Milestones</h2>
        <div className="pf-milestone-list">
          {milestones.map((m, i) => (
            <Reveal as="div" className="pf-milestone-item" data-status={m.status} key={m.title} delay={i * 70}>
              <div className="pf-milestone-mark" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14 }}>{m.title}</div>
                {m.date && <div className="pf-muted" style={{ fontSize: 12 }}>{m.date}</div>}
              </div>
              <span className="pf-badge" data-status={m.status}>{statusLabel[m.status] || goalStatusLabel[m.status]}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GOALS */}
      <section id="goals" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Goals</div>
        <h2 style={{ fontSize: 26 }}>Where this is headed</h2>
        <div className="pf-goals-grid">
          <div>
            <h4 style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>Short-term</h4>
            {goals.short.map((g) => (
              <div className="pf-goal-item" key={g.goal}>
                <span>{g.goal}</span>
                <span className="pf-badge">{goalStatusLabel[g.status]}</span>
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>Long-term</h4>
            {goals.long.map((g) => (
              <div className="pf-goal-item" key={g.goal}>
                <span>{g.goal}</span>
                <span className="pf-badge">{goalStatusLabel[g.status]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="pf-section pf-wrap">
        <div className="pf-eyebrow">Contact</div>
        <h2 style={{ fontSize: 26, marginBottom: 12 }}>Get in touch</h2>
        <p className="pf-muted">Open to conversations about data engineering, projects, and opportunities.</p>
        <div className="pf-link-row" style={{ marginTop: 18 }}>
          {profile.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
        </div>
      </section>

      <footer className="pf-footer">
        {profile.name} — {profile.title}. Built to grow with the journey.
      </footer>

      {/* PROJECT MODAL */}
      {activeProject && (
        <div className="pf-modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="pf-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="pf-modal-close" onClick={() => setActiveProject(null)}>Close</button>
            <h3>{activeProject.name}</h3>
            <span className="pf-badge" data-status={activeProject.status}>{statusLabel[activeProject.status]}</span>

            <div className="pf-modal-row">
              <div className="k">Technologies</div>
              <div>{activeProject.details.technologies}</div>
            </div>
            {activeProject.details.role && (
              <div className="pf-modal-row"><div className="k">My Role</div><div>{activeProject.details.role}</div></div>
            )}
            {activeProject.details.problem && (
              <div className="pf-modal-row"><div className="k">Problem</div><div>{activeProject.details.problem}</div></div>
            )}
            {activeProject.details.solution && (
              <div className="pf-modal-row"><div className="k">Solution</div><div>{activeProject.details.solution}</div></div>
            )}
            {activeProject.details.architecture && (
              <div className="pf-modal-row"><div className="k">Architecture</div><div>{activeProject.details.architecture}</div></div>
            )}
            {activeProject.details.challenges && (
              <div className="pf-modal-row"><div className="k">Challenges</div><div>{activeProject.details.challenges}</div></div>
            )}
            {activeProject.details.learned && (
              <div className="pf-modal-row"><div className="k">What I Learned</div><div>{activeProject.details.learned}</div></div>
            )}
            {activeProject.details.results && (
              <div className="pf-modal-row"><div className="k">Results</div><div>{activeProject.details.results}</div></div>
            )}
            <div className="pf-modal-row"><div className="k">Status</div><div>{activeProject.details.status}</div></div>
            {(activeProject.github || activeProject.demo) && (
              <div className="pf-modal-links">
                {activeProject.github && (
                  <a className="pf-social-btn" href={activeProject.github} target="_blank" rel="noreferrer">GitHub</a>
                )}
                {activeProject.demo && (
                  <a className="pf-social-btn" href={activeProject.demo} target="_blank" rel="noreferrer">Demo</a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
