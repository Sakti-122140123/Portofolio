// Isi deck QA. Urutan `slides` adalah urutan halaman; pilihan `layout` ada di components/deck/DeckSlides.jsx
const deckQaData = {
  footer: "Quality Assurance Portfolio",
  slides: [
    {
      layout: "cover",
      role: "Quality Assurance",
      lead: "I test web systems for a campus, a city government, and a humanitarian organization. I also build them, so I can read the code behind a bug.",
      photo: "suit",
    },
    {
      layout: "table",
      title: "Ten projects, seen from the testing side",
      intro: "Testing was my job in Harmony, SIMAMANG, and SIMAS. In the other projects it was part of building.",
      head: ["Project", "What it is", "What had to be right", "Evidence"],
      rows: [
        ["harmony", "Letter approval for a faculty", "Approval steps, access rights, API", "120+ test cases, 88.57% user acceptance"],
        ["simamang", "Internship portal of a city office", "Registration, uploads, private scores", "4 status stages and 2 roles verified"],
        ["simas", "Letters between city agencies", "Letter route, access rights, audit log", "3 roles checked against a permission matrix"],
        ["hi-institute", "Online class platform", "Small screens, two themes, safe releases", "Usable from 320 px, staging before production"],
        ["aqiqah-berbagi", "Online ordering and payment", "One bill per order, safe file uploads", "Upload validation, new payment flow ready for release"],
        ["human-initiative", "Main website and microsites", "Short flows on phones and desktop", "A 4-step poster and a 5-screen recap"],
        ["casheye", "Banknote reader for blind users", "Results on photos the model never saw", "240 of 1,200 photos kept for validation"],
        ["afenter-pcd", "Parking slot detection", "Real light, crowded or blurry photos", "243 campus photos, 2 automatic upload checks"],
        ["bike-sharing-dashboard", "Rental data dashboard", "Missing values, data types, outliers", "17,379 hourly records checked"],
        ["kyuubi-mml", "Music emotion research", "Every setup measured the same way", "11 setups compared on accuracy and macro F1"],
      ],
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
      layout: "columns",
      title: "Two systems for the city of Bandar Lampung",
      intro: "Tested during my internship at Dinas Kominfo in 2025.",
      items: [
        {
          id: "simamang",
          points: [
            { title: "50+ interns", text: "The registration path was tested from the form to the confirmation email." },
            { title: "2 separate roles", text: "Pages and API responses were checked as admin and as applicant, so scores stay private." },
          ],
        },
        {
          id: "simas",
          points: [
            { title: "4-step route", text: "Test letters were followed from registration to the agency head, staff, and archive." },
            { title: "2 records compared", text: "Letter status matched the audit log, and unauthorized reversals were refused." },
          ],
        },
      ],
    },
    {
      layout: "columns",
      title: "Quality while building, at Human Initiative",
      intro: "Here I am a web developer, so testing starts before the code leaves my laptop.",
      items: [
        {
          id: "hi-institute",
          points: [
            { title: "Checked at 320 × 568", text: "The headline and main button stay visible without scrolling on a small phone." },
            { title: "Staging first", text: "Every change goes through a pull request and staging before production." },
          ],
        },
        {
          id: "aqiqah-berbagi",
          points: [
            { title: "One bill per order", text: "The new payment flow reuses an active invoice, so nobody is billed twice. Ready for release." },
            { title: "Upload validation", text: "Files are checked before the system accepts them." },
          ],
        },
        {
          id: "human-initiative",
          points: [
            { title: "Short flows", text: "The Mother's Day poster takes 4 steps, about 2 minutes, from start to share." },
            { title: "3 languages", text: "Maintenance and fixes cover Indonesian, English, and Arabic pages." },
          ],
        },
      ],
    },
    {
      layout: "list",
      title: "Checking data and models",
      intro: "A wrong number can look just as convincing as a right one.",
      items: [
        { id: "casheye", text: "Every banknote photo was labeled, and part of the set was kept away from training.", result: "240 of 1,200 photos used only for validation." },
        { id: "afenter-pcd", text: "Photos came from real parking areas. The upload page refuses blurry or overcrowded photos.", result: "243 photos from 6 campus locations." },
        { id: "bike-sharing-dashboard", text: "I checked missing values, data types, and outliers before drawing any chart.", result: "17,379 hourly records over 731 days." },
        { id: "kyuubi-mml", text: "I documented each experiment, so all results could be compared fairly.", result: "11 setups compared on accuracy and macro F1.", bars: [["Audio", 25.3], ["MIDI", 31.8], ["Lyrics", 36.8], ["Audio and lyrics", 42.1]] },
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
