// daftar proyek — mau nambah/kurang proyek, edit di sini
// colors: warna yang dipakai situsnya, yang pertama jadi warna halaman detail
// gambar halaman detail: public/projects/detail/<id>-a.webp (16:9) dan <id>-b.webp (4:3), layar HP: public/projects/phone/<id>.webp
const projects = [
  {
    id: "hi-institute",
    name: "HI Institute",
    category: "E-Learning Platform",
    image: "/projects/hi-institute.webp",
    colors: ["#1D42A9", "#111827", "#2A6AED", "#3B82F6", "#EFF6FF"],
    shortDescription:
      "Online class platform for HI Institute, covering enrollment, learning progress, scoring, and certificates, with an admin back office to run the programs.",
    role: "Developer, team project",
    techStack: ["Yii2", "PHP", "PostgreSQL", "GitHub Actions"],
    description:
      "HI Institute offers online classes and consulting for organizations. The platform combines a public website, learning pages for participants, and an admin back office. I work on it with the web team at Human Initiative, mostly on the learning modules: classes and competencies, scoring, and certificates.",
    keyContribution: [
      "Extended certificate scoring, including the grade table on the back of each certificate",
      "Restructured classes and competencies in the admin area, with database migrations for the new structure",
      "Fixed public account registration and the login process",
      "Improved the dashboard with dark mode, a mobile layout, and lists sorted by latest change",
      "Set up automated deployment to staging and production with GitHub Actions",
    ],
    devRelevance:
      "Full-stack work in Yii2 and PostgreSQL, from database migrations to the admin and participant pages.",
    link: "https://hiinstitute.or.id/",
  },
  {
    id: "aqiqah-berbagi",
    name: "Aqiqah Berbagi",
    category: "Online Ordering Platform",
    image: "/projects/aqiqah-berbagi.webp",
    colors: ["#2D5346", "#2E1F0F", "#F9BB1F", "#F5F3EF", "#FCFBF8"],
    shortDescription:
      "Aqiqah ordering platform by Human Initiative. Families place an order, pay online, and follow it from their phone.",
    role: "Developer, team project",
    techStack: ["React", "Express", "TypeScript", "MySQL", "Xendit"],
    description:
      "Aqiqah Berbagi is Human Initiative's service for ordering aqiqah and sharing it with communities in need. The platform has a public React site, an admin area, and an Express API connected to the Xendit payment gateway. I work on it with the web team, on payment, order tracking, security, and page speed.",
    keyContribution: [
      "Made every unpaid order payable from its status page, reusing or renewing the Xendit invoice as needed",
      "Made orders easy to find again with a copyable order number, WhatsApp sharing, and orders remembered on the device",
      "Hardened the production app with security headers, strict CORS, and upload validation",
      "Cut landing page photos from 12 MB to 1.9 MB and added compression and caching",
    ],
    devRelevance:
      "Full-stack TypeScript work across a React front end, an Express API, and a payment gateway integration.",
    link: "https://aqiqahberbagi.com/",
  },
  {
    id: "human-initiative",
    name: "Human Initiative",
    category: "Organization Website",
    image: "/projects/human-initiative.webp",
    colors: ["#278DCD", "#36A9E0", "#F7F7F7", "#FFFFFF"],
    shortDescription:
      "Main website of Human Initiative, a humanitarian organization founded in 1999, with news, campaigns, events, and publications in three languages.",
    role: "Web Developer, team project",
    techStack: ["WordPress", "PHP"],
    description:
      "The Human Initiative website is where the organization publishes its programs, campaigns, public reports, and news in Indonesian, English, and Arabic. I am a web developer there, building microsites and maintaining and updating the WordPress site.",
    keyContribution: [
      "Build microsites for the organization",
      "Maintain the WordPress website and keep it running",
      "Update pages and features on the main website",
    ],
    devRelevance: "Microsites, maintenance, and updates on a multilingual WordPress site with a custom PHP theme.",
    link: "https://human-initiative.org/",
  },
  {
    id: "harmony",
    name: "Harmony FTI ITERA",
    category: "Academic Information System",
    image: "/projects/harmony.jpg",
    colors: ["#18181B", "#DAA520", "#FEF3C7", "#F3F4F6"],
    accent: "#9A7209", // dipakai di tautan antarproyek karena warna utamanya hampir hitam
    shortDescription:
      "Integrated academic correspondence system for Fakultas Teknologi Industri, Institut Teknologi Sumatera — handling multi-tier document approval workflows across faculties, departments, and student bodies campus-wide.",
    role: "Quality Assurance & Developer",
    techStack: ["Postman", "Laravel", "React", "MySQL", "Trello"],
    metrics: [
      { label: "Campus-Wide Reach", value: "11,000+ Users" },
      { label: "UAT Stakeholder Score", value: "88.57%" },
      { label: "Access Roles Verified", value: "4 User Tiers" },
    ],
    description:
      "The correspondence subsystem of Harmony manages official document flows (incoming letters, outgoing approvals, disposition chains) across the entire Faculty of Industrial Technology. The core challenge was ensuring that hierarchical approval chains between Dean, Department Heads, Lecturers, and Students work correctly without data leakage across role boundaries. I designed test scenarios using Equivalence Partitioning and Boundary Value Analysis, validated expected vs actual results across all permission tiers, and executed regression testing after each bug-fix cycle to verify zero side effects on existing workflows.",
    keyContribution: [
      "Validated hierarchical document approval chains across 4 user roles (Admin, Faculty, Lecturer, Student)",
      "Designed 120+ test cases using EP and BVA to cover edge-case input boundaries and multi-step workflows",
      "Achieved 88.57% UAT acceptance score measured through structured stakeholder evaluation forms",
      "Executed retesting and regression cycles after each fix to verify zero impact on existing user journeys",
    ],
    devRelevance:
      "Built full-stack features with Laravel and React, designed database schemas for correspondence tracking, implemented RESTful APIs, and deployed to institutional servers.",
    qaRelevance:
      "Conducted structured Black Box Testing and UAT on multi-role correspondence workflows. Designed EP & BVA test cases, validated data integrity across permission boundaries, and performed regression testing after fixes.",
    relevance:
      "Quality assurance and full-stack development for a production academic system serving 11,000+ campus users.",
    link: "https://harmony.fti.itera.ac.id/",
  },
  {
    id: "simamang",
    name: "SIMAMANG",
    category: "Government Information System",
    image: "/projects/simamang.png",
    colors: ["#30328D", "#155DFC", "#9727FB", "#FF6800", "#F5F8FC"],
    shortDescription:
      "Official internship management portal for Dinas Kominfo Kota Bandar Lampung — managing public registration, document verification, intern scoring, and administrative reporting for municipal internship programs.",
    role: "Quality Assurance & Developer",
    techStack: ["Postman", "Laravel", "React", "MySQL", "Trello"],
    metrics: [
      { label: "Cohorts Processed", value: "50+ Interns" },
      { label: "System Architecture", value: "Laravel REST + React" },
      { label: "Workflow Scope", value: "Registration to Evaluation" },
    ],
    description:
      "SIMAMANG digitized the entire internship pipeline at Dinas Kominfo — from public applicant registration and document uploads, through admin review and placement, to periodic evaluation scoring and final reporting. The main testing challenge was validating file upload boundaries (size limits, format restrictions), ensuring admin-only visibility of applicant scores, and verifying that status transitions (Pending → Accepted → Active → Completed) couldn't be bypassed or reversed. I tested both the public-facing registration flow and admin management dashboard independently.",
    keyContribution: [
      "Validated end-to-end registration flow: form submission, file upload constraints, and confirmation emails",
      "Tested admin dashboard: applicant filtering, score entry, and status lifecycle transitions",
      "Verified data isolation between Admin and Applicant roles to prevent unauthorized score visibility",
      "Collaborated with government supervisors to align test scenarios with institutional requirements",
    ],
    devRelevance:
      "Built full-stack features with Laravel REST API and React.js frontend for a government internship management portal.",
    qaRelevance:
      "Tested public registration workflows, file upload validation, role-based data isolation, and admin lifecycle management for a government production system.",
    relevance:
      "Quality assurance and development for a government digital transformation project at Dinas Kominfo Kota Bandar Lampung.",
    link: "https://simamang.bandarlampungkota.go.id/",
  },
  {
    id: "simas",
    name: "SIMAS",
    category: "Government Workflow & Archiving",
    image: "/projects/simas.png",
    colors: ["#0063AF", "#1447E6", "#09B6ED", "#1E2939", "#F9FAFB"],
    shortDescription:
      "Inter-agency digital correspondence system for Dinas Kominfo Kota Bandar Lampung — supporting official document disposition, hierarchical approval chains, and institutional e-archiving across 30+ municipal government agencies (OPD).",
    role: "Quality Assurance & Developer",
    techStack: ["Postman", "Laravel", "React", "MySQL", "Trello"],
    metrics: [
      { label: "Municipal OPDs Connected", value: "30+" },
      { label: "Document Flow", value: "Hierarchical Disposition" },
      { label: "Verification", value: "Role Permission Matrix" },
    ],
    description:
      "SIMAS handles formal government correspondence across 30+ OPD (Organisasi Perangkat Daerah) in Bandar Lampung — incoming mail registration, multi-level disposition routing between agency heads, and digital archival with audit trails. The key testing challenge was verifying that disposition chains route correctly through complex organizational hierarchies and that archived documents maintain data integrity. I designed a role-permission matrix covering Admin, Agency Heads, and Staff across multiple OPDs, then validated document status transitions and audit log accuracy.",
    keyContribution: [
      "Designed and executed a role-permission matrix covering Admin, Agency Heads, and Staff across 30+ OPDs",
      "Validated multi-tier disposition routing: incoming mail → agency head review → staff action → archive",
      "Verified document audit trail integrity and prevented unauthorized status reversals",
      "Executed regression testing prior to institutional release across connected government agencies",
    ],
    devRelevance:
      "Built full-stack features with Laravel and React.js for an inter-agency government correspondence and archiving system.",
    qaRelevance:
      "Tested hierarchical disposition workflows, role-permission boundaries across 30+ agencies, document audit trails, and archive integrity.",
    relevance:
      "Quality assurance for a multi-agency government digital correspondence system in production across Kota Bandar Lampung.",
    link: "https://simas.bandarlampungkota.go.id/",
  },
  {
    id: "casheye",
    name: "CashEye",
    category: "AI & Accessibility App",
    image: "/projects/casheye.png",
    colors: ["#1E3B8B", "#38BDF8", "#56BFBA", "#7BC26C", "#F0F2F5"],
    shortDescription:
      "AI app that helps people with visual impairments recognize Rupiah banknotes: point the phone camera at the money and it says the value out loud.",
    role: "Machine Learning, team project",
    techStack: ["Python", "YOLOv5", "PyTorch", "FastAPI", "Laravel", "JavaScript"],
    metrics: [
      { label: "Banknotes Recognized", value: "7 Denominations" },
      { label: "Training Data", value: "1,200 Images" },
      { label: "Detection Model", value: "YOLOv5s" },
    ],
    description:
      "CashEye is a capstone project by a six-person team at Coding Camp 2025. People who are blind or have low vision often depend on others to tell banknotes apart, which risks wrong amounts and fraud. CashEye reads the camera image in the browser, detects the banknote with a YOLOv5s model served through FastAPI, and speaks the value in Indonesian. I was on the machine learning side of the team.",
    keyContribution: [
      "Worked on the machine learning side: a YOLOv5s model that detects seven Rupiah denominations, from 1,000 to 100,000",
      "The model was trained in PyTorch on 1,200 of the team's own photos, labeled in Label Studio and split 80/20 for training and validation",
      "Detection runs as a FastAPI service that returns the denomination and a confidence score to the Laravel app",
    ],
    devRelevance:
      "A web app that connects a browser camera, a Laravel back end, and a Python model service.",
    link: "https://wahyuapriansyah1.github.io/protofolio-casheye/",
  },
  {
    id: "afenter-pcd",
    name: "AFEnter - Smart Parking Detection",
    category: "Computer Vision & Web App",
    image: "/projects/afenter.png",
    colors: ["#715AB7", "#B570D0", "#F6CFD3", "#CBE9D2", "#2F2D2B"],
    shortDescription:
      "Automated motorcycle parking detection system for Institut Teknologi Sumatera (ITERA) campus — analyzing slot availability across 243 images using an 11-stage digital image processing pipeline deployed on Streamlit.",
    role: "Project Manager & Developer",
    techStack: ["Python", "Streamlit", "OpenCV", "NumPy", "Digital Image Processing"],
    metrics: [
      { label: "Dataset Scale", value: "243 Campus Images" },
      { label: "Pipeline Scope", value: "11 Processing Stages" },
      { label: "Campus Coverage", value: "6 ITERA Locations" },
    ],
    description:
      "AFEnter is a digital image processing and computer vision project developed to support the smart campus initiative at Institut Teknologi Sumatera. The system automatically detects empty and occupied motorcycle parking slots across key campus facilities (GK-1, GK-2, Labtek 1 & 3, Building C & E) without requiring physical IoT sensors. As Project Manager, I led the project lifecycle, sprint coordination, and technical documentation, while co-developing the 11-stage image processing pipeline (grayscale conversion, adaptive thresholding, morphological filtering, and contour detection) deployed to an interactive Streamlit dashboard.",
    keyContribution: [
      "Led the project as Project Manager, coordinating milestone planning, task distribution, and documentation across the team",
      "Co-developed the 11-stage image processing pipeline using OpenCV and Python to segment and detect parking slot occupancy",
      "Collected and preprocessed a dataset of 243 real campus motorcycle parking images across diverse lighting and occupancy conditions",
      "Deployed and integrated the detection workflow into an interactive Streamlit web application for real-time visual inspection",
    ],
    devRelevance:
      "Built a computer vision web application in Python using OpenCV for image manipulation and contour analysis, integrated with a responsive Streamlit dashboard.",
    qaRelevance:
      "Evaluated detection accuracy and boundary behavior across 243 test images under diverse lighting conditions, shadow variations, and parking density levels.",
    relevance:
      "Demonstrated technical leadership and end-to-end delivery of an applied computer vision project from campus dataset collection to cloud deployment.",
    link: "https://afenter.streamlit.app/",
    github: "https://github.com/Sakti-122140123/Afenter_PCD",
  },
  {
    id: "bike-sharing-dashboard",
    name: "Bike Sharing Analytics Dashboard",
    category: "Data Analytics & Dashboard",
    image: "/projects/sepeda.png",
    colors: ["#2D223A", "#A16F8D", "#E9D4D0", "#8EBAD9", "#31333F"],
    shortDescription:
      "Interactive data analytics dashboard exploring Washington D.C. bike-sharing rental patterns across 2011–2012 — analyzing weather conditions, seasonal trends, and user behavior metrics built with Pandas, Seaborn, and Streamlit.",
    role: "Data Analyst & Developer",
    techStack: ["Python", "Pandas", "Streamlit", "Seaborn", "Matplotlib"],
    metrics: [
      { label: "Dataset Span", value: "2011–2012 Records" },
      { label: "Analysis Focus", value: "Weather & Seasonality" },
      { label: "Dashboard Tech", value: "Python · Streamlit" },
    ],
    description:
      "An end-to-end data analysis and visualization project analyzing the Capital Bikeshare dataset from Washington D.C. (2011–2012). The project follows the complete data analysis pipeline: data gathering, assessment, cleaning, exploratory data analysis (EDA), and interactive visualization. The deployed Streamlit dashboard provides users with real-time dynamic filters (date ranges, weather patterns, and seasonal factors) to inspect hourly and daily rental velocity between casual and registered users.",
    keyContribution: [
      "Performed end-to-end data cleaning, handling missing values, datatype casting, and outlier inspection across 17,000+ hourly bike records",
      "Conducted exploratory data analysis (EDA) to evaluate correlations between weather severity (temperature, humidity, windspeed) and rental demand",
      "Engineered visual charts using Seaborn and Matplotlib to illustrate seasonal rental peaks and weekday vs weekend behavior differences",
      "Built and deployed an interactive, production-ready Streamlit dashboard with custom sidebar date and category filters on Streamlit Cloud",
    ],
    devRelevance:
      "Developed an interactive data application in Python using Pandas for analytical querying and Streamlit for dynamic dashboard UI.",
    qaRelevance:
      "Validated data integrity during aggregation steps, verified filter boundary edge cases, and checked metric calculation consistency.",
    relevance:
      "Demonstrates strong data wrangling, exploratory analysis, and clear visual communication of insights through interactive web dashboards.",
    link: "https://submission-sakti-codingcamp2025.streamlit.app/",
    github: "https://github.com/Sakti-122140123/Analisis_Data_Dengan_Python",
  },
  {
    id: "kyuubi-mml",
    name: "Kyuubi — Multimodal Music Emotion",
    category: "Machine Learning & Research",
    image: null,
    shortDescription:
      "Academic research project exploring emotion classification in music by fusing three data modalities — audio spectral features (Librosa), lyrics semantics (NLP), and MIDI note patterns — through a late fusion machine learning architecture.",
    role: "Team Member, Research & Documentation",
    techStack: ["Python", "Scikit-learn", "Librosa", "Pandas", "NumPy"],
    metrics: [
      { label: "Architecture", value: "Late Fusion ML" },
      { label: "Data Modalities", value: "Audio · Lyrics · MIDI" },
      { label: "Pipeline", value: "Scikit-learn & Librosa" },
    ],
    description:
      "Kyuubi explores whether combining multiple data modalities improves emotion classification accuracy over single-modality approaches. The pipeline extracts MFCCs and spectral features from audio (Librosa), TF-IDF vectors from lyrics text, and note density/velocity features from MIDI files, then trains independent classifiers per modality before combining predictions through a late fusion layer. I focused on experiment documentation, performance visualization, and coordinating parallel research tracks among team members.",
    keyContribution: [
      "Documented experiment procedures, hyperparameter configurations, and per-modality accuracy metrics",
      "Created performance comparison visualizations across single-modality vs fused model results",
      "Coordinated task division for parallel feature extraction pipelines (audio, lyrics, MIDI)",
      "Contributed to structured academic writing and presentation materials for final submission",
    ],
    devRelevance:
      "Built Python data processing pipelines with Scikit-learn and Librosa for multi-source feature extraction and late fusion classification.",
    qaRelevance:
      "Systematically documented experiment procedures, tracked model performance metrics, and validated reproducibility of results across multiple runs.",
    relevance:
      "Practiced structured documentation, experiment tracking, and research coordination in a team-based academic ML project.",
    link: "https://github.com/Sakti-122140123",
  },
];

export default projects;
