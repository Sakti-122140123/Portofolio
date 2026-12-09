// Data for Junior Programmer (JP) Deck — Environmental Agency of DKI Jakarta Province (DLH DKI Jakarta)
const deckJpData = {
  // ---- Target Position ----
  agency: "Environmental Agency of DKI Jakarta Province",
  position: "Junior Programmer (JP)",

  // ---- Cover ----
  headline: "Junior Programmer · Frontend & Full-Stack Web",
  tagline:
    "Bachelor of Computer Science · Sumatera Institute of Technology · GPA 3.56/4.00 (Cum Laude)",
  coverBadges: [
    "HTML5 & CSS3",
    "JavaScript (ES6+)",
    "React.js",
    "REST API Integration",
    "Responsive Design",
  ],

  // ---- Metrics ----
  metrics: [
    {
      value: "1+ yrs",
      label: "Information system development",
      context: "Campus & government",
      detail: "Full Stack Developer (2025–2026) & Web Developer Intern (2025)",
    },
    {
      value: "3",
      label: "Production web systems",
      context: "Harmony, SIMAS, SIMAMANG",
      detail: "React.js over Laravel, MySQL, multi-role architecture",
    },
    {
      value: "2–5 days",
      label: "Correspondence workflow",
      context: "Harmony FTI ITERA",
      detail: "Reduced from 7–10 working days via digital administration",
    },
    {
      value: "100%",
      label: "Functional test pass rate",
      context: "Black box & UAT",
      detail: "Stakeholder UAT satisfaction score 88.57%",
    },
  ],

  // ---- Summary ----
  shortSummary:
    "Bachelor of Computer Science from Sumatera Institute of Technology (GPA 3.56/4.00, Cum Laude) with over 1 year of experience building and testing web-based information systems for government and campus environments. Experienced in developing responsive React interfaces, connecting them to Laravel REST APIs, and finalizing work with functional testing and technical documentation.",

  // ---- DLH Relevance ----
  dlhRelevance: {
    title: "Relevance for DLH DKI Jakarta",
    points: [
      {
        label: "Digital Public Services",
        text: "SIMAMANG — portal registration and status tracking used by citizens, a pattern required for DLH public services.",
      },
      {
        label: "Correspondence & Archiving",
        text: "SIMAS — multi-agency tiered disposition workflow with audit trails, closely aligned with official government correspondence governance.",
      },
      {
        label: "Data-Driven Decisions",
        text: "Interactive analytical dashboards for extracting trends from raw data and presenting them visually.",
      },
    ],
  },

  // ---- Job Requirement Fit (Evidence Matrix) ----
  fit: {
    intro:
      "Mapping the 6 specific job requirements for Junior Programmer to verifiable work evidence.",
    rows: [
      {
        requirement: "Bachelor's Degree in Computer Science / Informatics",
        evidence:
          "Bachelor in Informatics Engineering, Sumatera Institute of Technology (2022–2026). Graduated Cum Laude with GPA 3.56/4.00.",
        proof: "Diploma & Transcript",
      },
      {
        requirement: "Minimum 1 year of information system development experience",
        evidence:
          "Full Stack Developer & QA — Website Harmony FTI ITERA (Sep 2025–Aug 2026) and Web Developer & QA Intern — City Communication and Information Office of Bandar Lampung (Jun–Aug 2025).",
        proof: "2 government systems + 1 campus system",
      },
      {
        requirement: "Proficiency in HTML, CSS, JavaScript",
        evidence:
          "Production interfaces built with semantic HTML, CSS layouts, and ES6+ JavaScript — including forms, validation, and interactive components.",
        proof: "Harmony · SIMAS · SIMAMANG",
      },
      {
        requirement: "Proficiency in frontend frameworks (React / Vue)",
        evidence:
          "React.js across 3 systems: component architecture, state management, routing, and role-based UI views.",
        proof: "React.js · Inertia.js",
      },
      {
        requirement: "API Integration & Backend connection",
        evidence:
          "Connecting React frontend to Laravel RESTful endpoints, handling JSON payloads, JWT/session auth, and asynchronous error states.",
        proof: "RESTful JSON APIs · Axios",
      },
      {
        requirement: "Understanding of responsive design",
        evidence:
          "Responsive layouts for admin dashboards and public portals across desktop, tablet, and mobile, verified on multiple breakpoints.",
        proof: "Fluid layout · Adaptive grid",
      },
    ],
  },

  // ---- Skill Groups ----
  skillGroups: [
    {
      category: "Frontend & UI",
      icon: "Code2",
      items: [
        "React.js",
        "Inertia.js",
        "HTML5 / Semantic",
        "CSS3 / Tailwind / Bootstrap",
        "Responsive Design",
        "JavaScript (ES6+)",
      ],
    },
    {
      category: "Backend & Integration",
      icon: "GitBranch",
      items: [
        "PHP / Laravel",
        "RESTful API",
        "PostgreSQL / MySQL",
        "Git & GitHub",
        "Postman (API Testing)",
        "JSON Data Handling",
      ],
    },
    {
      category: "Testing & Delivery",
      icon: "Wrench",
      items: [
        "Black Box Testing",
        "UAT (User Acceptance Test)",
        "Bug Tracking & Fixes",
        "Vercel / Linux Deploy",
        "Documentation",
        "Collaboration & Agile",
      ],
    },
  ],

  // ---- Workflow ----
  workflow: [
    {
      step: "1. Analysis",
      detail: "Reviewing requirements & user stories with stakeholders",
    },
    {
      step: "2. UI Dev",
      detail: "Building responsive React components & forms",
    },
    {
      step: "3. API Sync",
      detail: "Connecting frontend to Laravel backend endpoints",
    },
    {
      step: "4. Testing",
      detail: "Executing black-box testing and UAT validation",
    },
    {
      step: "5. Release",
      detail: "Deploying to production server with documentation",
    },
  ],

  // ---- Projects ----
  projects: {
    simas: {
      name: "SIMAS",
      kicker: "Multi-Agency Government Correspondence & Disposition System",
      domain: "simas.bandarlampungkota.go.id",
      badge: "Government System",
      image: "/projects/simas.png",
      stack: ["PHP Laravel", "React.js", "MySQL", "REST API"],
      summary:
        "Official government correspondence system developed during internship at Diskominfo Bandar Lampung to digitize letters, multi-level dispositions, and archives across regional agencies.",
      points: [
        "Built responsive frontend interfaces for letter tracking and multi-tier disposition workflows.",
        "Integrated React frontend with Laravel backend via RESTful APIs for real-time status updates.",
        "Conducted thorough testing to ensure secure handling of official documents and audit logs.",
      ],
    },
    simamang: {
      name: "SIMAMANG",
      kicker: "Public Service Portal & Application Tracking",
      domain: "simamang.bandarlampungkota.go.id",
      badge: "Public Service",
      image: "/projects/simamang.png",
      stack: ["PHP Laravel", "JavaScript", "MySQL", "Bootstrap"],
      summary:
        "Public service portal streamlining citizen applications and status monitoring, reducing manual paperwork and improving transparency.",
      points: [
        "Developed intuitive citizen-facing submission forms and tracking dashboards.",
        "Optimized mobile responsiveness for accessibility across various devices.",
        "Ensured data integrity and fast response times for high-volume public requests.",
      ],
    },
    harmony: {
      name: "Harmony FTI ITERA",
      kicker: "Campus Academic & Administrative Information System",
      domain: "harmony.itera.ac.id",
      badge: "Campus System",
      image: "/projects/harmony.jpg",
      stack: ["PHP Laravel", "React.js", "PostgreSQL", "Inertia.js"],
      summary:
        "Integrated campus administration platform for Faculty of Industrial Technology ITERA, handling academic workflows and internal letters.",
      points: [
        "Accelerated processing time from 7-10 days down to 2-5 days through automated digital routing.",
        "Implemented role-based access control (RBAC) for students, lecturers, and administrators.",
        "Achieved an 88.57% satisfaction score in formal stakeholder UAT evaluations.",
      ],
    },
  },

  // ---- Closing ----
  closingTitle: "Ready to Deliver Reliable Systems for DLH DKI Jakarta",
  closingText:
    "With a solid foundation in Computer Science, hands-on experience in government web systems, and a commitment to clean code and thorough testing, I am fully prepared to contribute as a Junior Programmer.",
  valueProposition:
    "Fast learner, adaptable to government operational standards, and dedicated to delivering responsive and bug-free web applications.",
};

export default deckJpData;
