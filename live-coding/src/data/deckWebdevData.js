// Data khusus untuk deck Web Developer
const deckWebdevData = {
  // ---- Sampul ----
  headline: "Web Developer · Laravel, React & PHP",
  tagline:
    "Computer Science Graduate · Institut Teknologi Sumatera · GPA 3.56/4.00. Web Developer at Human Initiative, working on features from database to interface, testing them, and shipping them to production.",
  coverBadges: ["React", "Laravel & PHP", "Yii2", "Express", "RESTful API", "MySQL & PostgreSQL"],
  facts: [
    { label: "Current role", value: "Web Developer", detail: "Human Initiative" },
    { label: "Education", value: "CS Graduate", detail: "ITERA · GPA 3.56" },
    { label: "Core stack", value: "Laravel & React", detail: "PHP, MySQL, Git" },
  ],

  // ---- Ringkasan ----
  metrics: [
    { value: "11,000+", label: "Campus Users", context: "Harmony FTI ITERA", detail: "Academic correspondence system" },
    { value: "30+", label: "Agencies Connected", context: "SIMAS, Bandar Lampung", detail: "Government correspondence and archiving" },
    { value: "88.57%", label: "UAT Score", context: "Harmony FTI ITERA", detail: "Measured with faculty stakeholders" },
    { value: "3", label: "Microsites in 2026", context: "Human Initiative", detail: "Mother's Day, donor recap, and HFI seminar" },
  ],
  summary:
    "I build and maintain web platforms at Human Initiative: an online class platform, an ordering site with online payment, and the organization's WordPress website and microsites. Before that I worked on two government systems at Dinas Kominfo Kota Bandar Lampung and an academic system at ITERA. I am looking for a Web Developer or Full-Stack Engineer role.",
  targetRoles: ["Web Developer", "Full-Stack Engineer", "Front-End Developer"],
  principles: [
    { label: "Database to interface", text: "Schema, API, and responsive pages handled as one piece of work." },
    { label: "Tested before release", text: "Black-box testing, UAT, and regression checks during development." },
    { label: "Automated releases", text: "Staging and production deployed with GitHub Actions." },
  ],

  // ---- Kecocokan peran ----
  roleFit: {
    intro: "What I bring to a web team, with the work behind it.",
    points: [
      {
        icon: "Code2",
        requirement: "Full-Stack Development",
        experience:
          "Built web applications with Laravel, React, and MySQL, from database design and RESTful APIs to responsive interfaces with role-based access control.",
        proof: "Harmony · SIMAS · SIMAMANG",
      },
      {
        icon: "Server",
        requirement: "API Design & Integration",
        experience:
          "Connected React front ends to Laravel and Express back ends, and worked with the Xendit payment gateway for online orders.",
        proof: "Aqiqah Berbagi · Harmony",
      },
      {
        icon: "Database",
        requirement: "Database Design",
        experience:
          "Designed MySQL schemas for academic and government systems, and wrote PostgreSQL migrations to restructure classes and competencies.",
        proof: "HI Institute · Harmony",
      },
      {
        icon: "ShieldCheck",
        requirement: "Security & Speed",
        experience:
          "Added upload validation to an ordering site that takes online payments, and prepared lighter photos, compression, and caching for its landing page.",
        proof: "Aqiqah Berbagi",
      },
      {
        icon: "GitBranch",
        requirement: "Version Control & Deployment",
        experience:
          "Work with Git and GitHub in a team, and set up automated deployment to staging and production with GitHub Actions.",
        proof: "HI Institute",
      },
      {
        icon: "ClipboardCheck",
        requirement: "Quality-First Approach",
        experience:
          "Apply black-box testing and UAT during development to catch issues early, then retest after every fix.",
        proof: "Harmony · 88.57% UAT score",
      },
    ],
  },

  // ---- Keahlian ----
  skillGroups: [
    {
      category: "Front End",
      icon: "Code2",
      items: ["React", "JavaScript (ES6+)", "TypeScript", "HTML5 & CSS3", "Tailwind CSS", "Responsive Web Design", "Component Architecture"],
    },
    {
      category: "Back End & Data",
      icon: "Database",
      items: ["PHP & Laravel", "Yii2", "Express", "WordPress", "RESTful API Design", "MySQL", "PostgreSQL"],
    },
    {
      category: "Testing & Delivery",
      icon: "Wrench",
      items: ["Git & GitHub", "GitHub Actions", "Vercel Deployment", "Postman (API Testing)", "Black Box Testing", "UAT", "Trello & Jira", "Technical Documentation"],
    },
  ],
  workflow: [
    { step: "1. Requirements", detail: "Needs and user flows with stakeholders" },
    { step: "2. Data & API", detail: "Schema, migrations, and endpoints" },
    { step: "3. Interface", detail: "Responsive pages and components" },
    { step: "4. Testing", detail: "Black-box, UAT, and regression" },
    { step: "5. Release", detail: "Staging, then production" },
  ],

  // ---- Proyek: satu slide penuh, lalu berdua, lalu ringkas ----
  featured: ["hi-institute", "aqiqah-berbagi"],
  pairs: [
    {
      title: "Campus & Organization Websites",
      subtitle: "An academic system used across the faculty, and the public website of a humanitarian organization.",
      ids: ["harmony", "human-initiative"],
    },
    {
      title: "Government Systems",
      subtitle: "Two production systems for Dinas Kominfo Kota Bandar Lampung.",
      ids: ["simamang", "simas"],
    },
  ],
  more: ["casheye", "afenter-pcd", "bike-sharing-dashboard", "kyuubi-mml"],

  // ---- Penutup ----
  closingText:
    "Open to Web Developer and Full-Stack Engineer roles, on-site in Jakarta or remote. I would love to hear from you.",
  valueProposition:
    "Laravel, React, and PHP across learning, payment, government, and campus platforms, with testing built into the work.",
};

export default deckWebdevData;
