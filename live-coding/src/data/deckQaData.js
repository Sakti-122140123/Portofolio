// Isi deck QA. Urutan `slides` adalah urutan halaman; pilihan `layout` ada di components/deck/DeckSlides.jsx
const deckQaData = {
  footer: "Quality Assurance Portfolio",
  slides: [
    {
      layout: "cover",
      role: "Quality Assurance",
      lead: "I test web systems for a campus and a city government. I also build them, so I can read the code behind a bug.",
      photo: "casual",
    },
    {
      layout: "table",
      title: "How I test",
      intro: "The same order on every system, from the first requirement to the user's verdict.",
      head: ["Step", "What I do", "Where I used it"],
      rows: [
        ["Agree on the result", "Settle with users and supervisors what the system should do in each case.", "SIMAMANG, with supervisors at Dinas Kominfo"],
        ["Design the cases", "Group inputs with Equivalence Partitioning, then test the edges with Boundary Value Analysis.", "Harmony, more than 120 test cases"],
        ["Run them as each user", "Repeat the same path for every role, including the actions that should be refused.", "SIMAS, a role and permission matrix"],
        ["Look behind the page", "Compare the API response and the stored status with what the screen shows.", "SIMAMANG scores, SIMAS audit log"],
        ["Report, then retest", "Write the steps, the expected result, and the actual result. Test again after the fix, along with the features around it.", "Harmony, after every round of fixes"],
        ["Let users decide", "Run user acceptance testing with a structured evaluation form.", "Harmony, 88.57% acceptance"],
      ],
      note: "Tools: Postman, Jira, Trello, Git and GitHub, MySQL, browser DevTools, and spreadsheets.",
    },
    {
      layout: "project",
      title: "Harmony FTI ITERA",
      intro: "Official letters for a faculty with more than 11,000 students. One wrong input can block everyone who comes after it.",
      id: "harmony",
      points: [
        { title: "120+ test cases", text: "Black-box cases built with Equivalence Partitioning and Boundary Value Analysis. All functional tests passed at the end." },
        { title: "4 user roles", text: "Each approval chain was walked as admin, faculty, lecturer, and student, to prove that no role can open or approve what belongs to another." },
        { title: "88.57% user acceptance", text: "Measured with faculty stakeholders through a structured evaluation form." },
        { title: "Regression after each fix", text: "Existing features and the API, checked in Postman, were tested again after every round of fixes." },
      ],
    },
    {
      layout: "project",
      title: "SIMAMANG",
      intro: "The internship portal of Dinas Kominfo Kota Bandar Lampung, tested during my internship in 2025.",
      id: "simamang",
      points: [
        { title: "50+ interns", text: "The registration path was tested from the form and documents to the confirmation email." },
        { title: "4 status stages", text: "Every change of status was tried, including the ones that should be refused." },
        { title: "2 separate roles", text: "Pages and API responses were checked as admin and as applicant, so scores stay private." },
        { title: "2 upload limits", text: "File size was tested below, at, and above the limit, and file formats on and off the list." },
      ],
    },
    {
      layout: "table",
      title: "Test cases from SIMAMANG",
      intro: "A summary of cases I ran on the city's internship portal.",
      head: ["Area", "Input or action", "Technique", "Expected result"],
      rows: [
        ["Registration", "Fill in the form, upload documents, and submit", "End to end", "Applicant receives the confirmation email"],
        ["Document upload", "File just below or exactly at the size limit", "Boundary Value Analysis", "Accepted"],
        ["Document upload ", "File just above the size limit", "Boundary Value Analysis", "Refused, with a clear reason"],
        ["Document format", "A file type that is not on the list", "Equivalence Partitioning", "Refused, with a clear reason"],
        ["Application status", "Pending, accepted, active, then completed", "State transition", "Allowed, in that order only"],
        ["Application status ", "Skip a stage, or go back to an earlier one", "State transition", "Refused"],
        ["Intern scores", "Opened by an applicant, on the page and through the API", "Role access", "Refused, only admins can see scores"],
      ],
    },
    {
      layout: "project",
      title: "SIMAS",
      intro: "Official letters between more than 30 agencies of the city government.",
      id: "simas",
      points: [
        { title: "3 roles checked", text: "Each combination in a role and permission matrix was tested as admin, agency head, and staff." },
        { title: "4-step route", text: "Test letters were followed from registration to the agency head, staff, and archive." },
        { title: "2 records compared", text: "Letter status matched the audit log, and unauthorized reversals were refused." },
        { title: "Regression before release", text: "Existing features were tested again before each release to the agencies." },
      ],
    },
    {
      layout: "background",
      title: "Experience and certificates",
      roles: [
        ["maganghub-human-initiative", "Build and check changes to a class platform, an ordering site, and the main website."],
        ["website-fakultas", "Black-box testing, acceptance testing, and regression for Harmony."],
        ["kominfo-internship", "Functional testing and development for SIMAMANG and SIMAS."],
      ],
    },
    {
      layout: "closing",
      heading: "Looking for a tester who can read the code?",
      lead: "I am open to QA Engineer, Manual QA, and Software Tester roles, on site in Jakarta or remote.",
      photo: "shirt",
    },
  ],
};

export default deckQaData;
