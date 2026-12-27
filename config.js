/* ===== Site settings ===== */
window.APP_CONFIG = {
  /* Where papers and results live:
     "supabase" = Supabase database (run backend/test_papers.sql, then tools/migrate_sheets_to_supabase.py --go)
     "sheets"   = the old Google Sheet through Apps Script (API_URL below). Switch back here if ever needed. */
  BACKEND: "supabase",

  /* Google Apps Script Web App URL (ends with /exec) — used only while BACKEND is "sheets" */
  API_URL: "https://script.google.com/macros/s/AKfycby0H8pi7yDw8Fh3oYvcVPMYsBB1jXDnybLQ2653OH8BwGw-GXE7IQ6X63uyn5edTZI/exec",

  /* Heading shown across the site */
  HEADING: "Satyansh Sir's Test Papers",

  /* Student login: the same Supabase project as the Doubt Portal (publishable key is public) */
  SUPABASE_URL: "https://axznixboebvixkigojvj.supabase.co",
  SUPABASE_KEY: "sb_publishable_g3vreHGOHm7lu4b91Qtahw_4uH-loXh",

  /* "Continue with Google" button on the login / sign-up pages and the Live Quiz.
     Switch to true only AFTER Google is turned on in Supabase → Authentication → Sign In / Providers → Google. */
  GOOGLE_LOGIN: false,

  /* Folders students see after login. "id" must match the paper's category.
     practice: true = sheet folder: no timer, no single attempt, every question checked instantly. */
  FOLDERS: [
    { id: "topic",  title: "Topic-wise Papers",      desc: "Chapter and topic tests",                    icon: "📘" },
    { id: "full",   title: "Full Syllabus Papers",   desc: "Tests on the complete syllabus",             icon: "📚" },
    { id: "main3h", title: "JEE Main 3-Hour Papers", desc: "Full-length papers in the JEE Main pattern", icon: "⏱️" },
    { id: "sheet",  title: "Practice Sheets",        desc: "Tap an option, check instantly, see solutions", icon: "📝", practice: true },
    { id: "pyq",    title: "IIT JEE PYQs Practice",  desc: "Year-wise, topic-wise and sub-topic-wise previous year questions", icon: "🎯", pyq: true },
    /* BITSAT folder on the home screen (exam: "BITSAT" keeps these papers out of the JEE subject folders).
       Its PYQs are the banks bitsat-phy / -chem / -math / -eng / -lr (assets/pyq.js). */
    { id: "bitsat-prev",   title: "Previous Year Question Papers", desc: "Full-length BITSAT papers, year by year", icon: "📄", exam: "BITSAT" },
    { id: "bitsat-sample", title: "Sample Papers",                 desc: "Full-length sample papers in the BITSAT pattern", icon: "📝", exam: "BITSAT" }
  ],

  /* Subjects. Every folder can hold papers of any subject (or all three in one paper).
     Inside a folder that holds 2+ subjects, students get "All / Maths / Physics / Chemistry" filter buttons.
     A paper's subject comes from its Subject field ("Mathematics", "Physics, Chemistry", …); blank = the first one here. */
  /* PYQ Practice: show the exam/date tag (e.g. "JEE Main 2025 · 22 Jan Shift 1") on every question card.
     false = the tag is shown only inside the solution. */
  PYQ_SHOW_SOURCE: true,

  SUBJECTS: [
    { name: "Mathematics", short: "Maths", show: true,  icon: "📐" },
    { name: "Physics",     show: true,  icon: "🧲" },
    { name: "Chemistry",   show: true,  icon: "⚗️" }
  ]
};
