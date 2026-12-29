// Isi deck Web Developer. Urutan `slides` adalah urutan halaman; pilihan `layout` ada di components/deck/DeckSlides.jsx
const deckWebdevData = {
  footer: "Web Developer Portfolio",
  slides: [
    {
      layout: "cover",
      role: "Web Developer",
      lead: "I maintain and extend web platforms at Human Initiative. For the city of Bandar Lampung, I built two systems from scratch.",
      photo: "arms",
    },
    {
      layout: "table",
      title: "Web projects I worked on",
      intro: "Two were built from scratch. The other four were already running when I joined.",
      head: ["Project", "What it is", "Starting point", "My part", "Built with"],
      rows: [
        ["hi-institute", "Online class platform", "Existing system", "Class structure, certificate scores, releases", "Yii2, PostgreSQL, GitHub Actions"],
        ["aqiqah-berbagi", "Online ordering and payment", "Existing system", "Payment, order tracking, upload checks", "React, Express, TypeScript, MySQL"],
        ["human-initiative", "Main website and microsites", "Existing system", "Three microsites, maintenance, updates", "WordPress, PHP"],
        ["harmony", "Letter approval for a faculty", "Existing system", "Correspondence features, database, API", "Laravel, React, MySQL"],
        ["simamang", "Internship portal of a city office", "Built from scratch", "Registration and admin features", "Laravel, React, MySQL"],
        ["simas", "Letters between city agencies", "Built from scratch", "Letter routing and archive features", "Laravel, React, MySQL"],
      ],
    },
    {
      layout: "table",
      title: "What I work with",
      intro: "Grouped by layer, with the projects where I used it.",
      head: ["Layer", "Tools", "Used in"],
      rows: [
        ["Interface", "React, JavaScript, TypeScript, Tailwind CSS", "Aqiqah Berbagi, Harmony, SIMAMANG, SIMAS, this portfolio"],
        ["Server and API", "Laravel, Yii2, Express, REST", "Harmony, SIMAMANG, SIMAS, HI Institute, Aqiqah Berbagi"],
        ["Content", "WordPress with a custom PHP theme", "Human Initiative"],
        ["Data", "MySQL, PostgreSQL, migrations", "HI Institute, Aqiqah Berbagi, Harmony"],
        ["Payment", "Xendit invoices", "Aqiqah Berbagi"],
        ["Testing", "Postman, black-box testing, user acceptance testing", "Harmony, SIMAMANG, SIMAS"],
        ["Release", "Git, pull requests, GitHub Actions, Vercel", "HI Institute, this portfolio"],
      ],
    },
    {
      layout: "project",
      title: "HI Institute",
      intro: "Online classes for organizations: a public site, learning pages, and an admin area.",
      id: "hi-institute",
      points: [
        { title: "Chapters with their own tests", text: "Restructured classes in Yii2 and PostgreSQL, with migrations. Each chapter now has a pre-test, the material, and a post-test." },
        { title: "Two-sided certificates", text: "Extended the scoring, so a grade table is printed on the back." },
        { title: "Pages that start at 320 px", text: "Rebuilt the mobile home page, menu, and footer, and served smaller class covers." },
        { title: "Automated releases", text: "GitHub Actions deploys each merged pull request to staging, then to production." },
      ],
    },
    {
      layout: "project",
      title: "Aqiqah Berbagi",
      intro: "Families order, pay online, and follow the order from their phone.",
      id: "aqiqah-berbagi",
      points: [
        { title: "One order across three parts", text: "The public React site, the admin area, and the Express API share one order flow." },
        { title: "Payment that can be resumed", text: "A pay button on the status page reuses the active Xendit invoice or creates a new one. Ready for release." },
        { title: "Orders that are easy to find", text: "Copy the number, send it to WhatsApp, or open it from the device's own list. Ready for release." },
        { title: "Lighter first load", text: "Prepared smaller versions of all 10 landing page photos, plus compression and caching." },
      ],
    },
    {
      layout: "project",
      title: "Human Initiative",
      intro: "The main website in three languages, and the microsites around it.",
      id: "human-initiative",
      points: [
        { title: "Mother's Day 2026", text: "Visitors choose a character, write a message, and get a poster in 4 short steps.", link: "https://human-initiative.org/hari-ibu-2026/" },
        { title: "Donor recap 2026", text: "A year of donations told as a travel passport, in 5 screens.", link: "https://human-initiative.org/recap-2026/" },
        { title: "HFI national seminar", text: "Agenda, map, 12 speakers, and the recording on 1 page.", link: "https://www.humanitarianforum.or.id/seminar-nasional-rkt-hfi-2026/" },
        { title: "Maintenance and updates", text: "Routine fixes and new pages in WordPress, with a custom PHP theme." },
      ],
    },
    {
      layout: "project",
      title: "Harmony FTI ITERA",
      intro: "Official letters for a faculty with more than 11,000 students.",
      id: "harmony",
      points: [
        { title: "7 to 10 days became 2 to 5", text: "Letters that used to move by hand are now submitted, approved, and followed online." },
        { title: "Approval for each office", text: "Built the correspondence features in Laravel and React, with a digital approval step for every office." },
        { title: "Database and API", text: "Designed the tables that track each letter and the REST API the interface uses." },
        { title: "88.57% user acceptance", text: "Scored by faculty stakeholders with a structured evaluation form." },
      ],
    },
    {
      layout: "columns",
      title: "Two systems for the city of Bandar Lampung",
      intro: "Built from scratch with Laravel and React during my internship at Dinas Kominfo in 2025.",
      items: [
        {
          id: "simamang",
          points: [
            { title: "From form to final score", text: "Applicants register and upload documents online. Admins place and score them." },
            { title: "50+ interns", text: "Each application moves through 4 stages, and scores stay visible to admins only." },
          ],
        },
        {
          id: "simas",
          points: [
            { title: "30+ agencies", text: "Letters are registered, forwarded, and archived in one system." },
            { title: "Access by role", text: "Admins, agency heads, and staff each see and do only what their role allows." },
          ],
        },
      ],
    },
    {
      layout: "background",
      title: "Experience and certificates",
      roles: [
        ["maganghub-human-initiative", "HI Institute, Aqiqah Berbagi, the main website, and its microsites."],
        ["website-fakultas", "Correspondence features for Harmony, in Laravel and React."],
        ["kominfo-internship", "SIMAMANG and SIMAS, two systems used by the city government."],
      ],
    },
    {
      layout: "closing",
      heading: "Have a website to build or look after?",
      lead: "I am open to Web Developer and Full-Stack Engineer roles, on site in Jakarta or remote.",
      photo: "shirt",
    },
  ],
};

export default deckWebdevData;
