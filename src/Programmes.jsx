import React from "react";

export const PROGRAMS = [
  {
    id: "engineering",
    num: "01",
    t: "Engineering",
    subtitle: "B.E. & B.Tech Streams",
    d: "CSE, IT, ECE, EEE, Mechanical, Civil and related domains",
    tags: ["CSE", "IT", "ECE", "EEE", "Mechanical", "Civil"],
    accent: "#2a3fd1",
    badgeClass: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 18l6-6-6-6" />
        <path d="M8 6l-6 6 6 6" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    details: {
      tagline: "Hands-on, industry-aligned engineering training bridging academic syllabi with enterprise standards.",
      about: "Our Engineering training tracks are crafted in collaboration with leading technology companies and industry partners. Designed for university and college engineering students, each module moves beyond passive lectures to immersive, project-driven labs that simulate actual industrial production and engineering tasks.",
      highlights: [
        "Specialized tracks covering software development, embedded IoT, CAD modeling, and civil BIM",
        "Directly aligned with Naan Mudhalvan and Anna University / State University partner guidelines",
        "Training delivered on campus by senior engineers with active production backgrounds",
        "Mock technical interview rounds, coding assessments, and domain viva preparation",
      ],
      curriculum: [
        {
          title: "Computer Science & IT Track",
          desc: "Full-Stack Web Technologies, Python for Data & Automation, Database Engineering, and Modern Cloud Fundamentals.",
        },
        {
          title: "ECE & EEE Embedded Systems",
          desc: "Microcontroller Architectures, IoT Sensors & Protocols, Circuit Simulation, and Industrial Automation with PLC/SCADA.",
        },
        {
          title: "Mechanical Design & CAD/CAM",
          desc: "AutoCAD 2D/3D Drafting, SolidWorks Parametric Modeling, GD&T, CNC Toolpath Programming, and Industrial 5S.",
        },
        {
          title: "Civil & Structural Engineering",
          desc: "Revit Architecture, Structural Detailing, Building Information Modeling (BIM) basics, and Field Quantity Surveying.",
        },
      ],
      careers: [
        "Software Engineer / Full Stack Developer",
        "Embedded Systems & IoT Engineer",
        "CAD / CAE Design Engineer",
        "Site Engineer / BIM Modeler",
        "Quality Assurance & Testing Analyst",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "2nd, 3rd, and Final Year students pursuing B.E. / B.Tech / M.E. across all engineering disciplines.",
    },
  },
  {
    id: "arts-science",
    num: "02",
    t: "Arts & Science",
    subtitle: "Degree Programmes",
    d: "Computer Science, Commerce, Management, English and related subjects",
    tags: ["Computer Science", "Commerce", "Management", "English", "Business Analytics"],
    accent: "#0d9488",
    badgeClass: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="9" y1="7" x2="15" y2="7" />
        <line x1="9" y1="11" x2="13" y2="11" />
      </svg>
    ),
    details: {
      tagline: "High-impact practical skills that transform general degree education into corporate career readiness.",
      about: "Arts and Science graduates represent a vast talent force across Tamil Nadu. This track delivers practical commercial and digital skillsets across Computer Science (B.Sc / BCA), Commerce (B.Com / M.Com), Business Administration (BBA / MBA), and English literature, empowering students with the tools corporations expect on Day 1.",
      highlights: [
        "Hands-on TallyPrime with GST, corporate payroll, and advanced Excel modeling",
        "Applied software and web fundamentals for BCA and B.Sc Computer Science students",
        "Sales, digital marketing, and modern customer relationship management (CRM) workflows",
        "Professional business correspondence, email etiquette, and presentation speaking",
      ],
      curriculum: [
        {
          title: "Applied Computer Science & Web",
          desc: "Modern HTML5/CSS3, JavaScript essentials, SQL databases, and office automation scripting.",
        },
        {
          title: "Commerce, Accounting & GST",
          desc: "TallyPrime ERP, GST Invoicing & Filing, Financial Statements, and Advanced Excel spreadsheets with PivotTables.",
        },
        {
          title: "Management & Digital Business",
          desc: "Digital Marketing Fundamentals, SEO/SEM, Social Media Marketing, CRM tools, and Retail / Banking operations.",
        },
        {
          title: "Professional English & Communication",
          desc: "Corporate vocabulary, email drafting, verbal fluency, and executive workplace presentations.",
        },
      ],
      careers: [
        "Accounting & Tax Executive",
        "Digital Marketing Associate",
        "Business Operations & CRM Specialist",
        "Junior Web Developer / Data Assistant",
        "Client Relationship & Banking Officer",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "Undergraduate and postgraduate students of B.Sc, BCA, B.Com, BBA, B.A., and allied degrees.",
    },
  },
  {
    id: "polytechnic",
    num: "03",
    t: "Polytechnic",
    subtitle: "Diploma & Technical",
    d: "Technical and practical subject trainers",
    tags: ["Practical Labs", "Workshop Tech", "Field Practice", "CAD Drafting", "Industrial Tools"],
    accent: "#d97706",
    badgeClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    details: {
      tagline: "Action-oriented technician training focusing on practical workshop mastery and industrial maintenance standards.",
      about: "Polytechnic students learn best with their hands on equipment. Our polytechnic training brings seasoned industry technicians directly to college workshops to teach practical diagnostic, testing, blueprint reading, and preventive maintenance routines demanded by modern manufacturing facilities.",
      highlights: [
        "80% practical workshop and lab execution with minimal passive blackboard teaching",
        "Instructors with active experience in industrial plants and OEM assembly floors",
        "Training on calibrated measuring tools, industrial multimeters, and diagnostic panels",
        "Industrial 5S housekeeping, safety compliance protocols, and standard operating procedures (SOPs)",
      ],
      curriculum: [
        {
          title: "Electrical & Electronics Labs",
          desc: "Industrial motor control, panel wiring, circuit breaker troubleshooting, sensor connections, and safety relays.",
        },
        {
          title: "Mechanical Workshop & Maintenance",
          desc: "Precision vernier / micrometer calibration, assembly fitting, bearing replacement, and preventive overhaul.",
        },
        {
          title: "Industrial CAD & Blueprint Reading",
          desc: "Orthographic & isometric projection reading, AutoCAD 2D drafting, and schematic wiring interpretation.",
        },
        {
          title: "Plant Safety & Workplace 5S",
          desc: "Lockout/tagout procedures, personal protective equipment (PPE), hazard mitigation, and audit readiness.",
        },
      ],
      careers: [
        "Junior Plant Maintenance Technician",
        "Production & Assembly Supervisor",
        "AutoCAD Draftsman / Detailer",
        "Quality Control & Inspection Assistant",
        "Field Service & Installation Engineer",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "Polytechnic Diploma students in Mechanical, Electrical, Electronics, Civil, Automobile, and Tool Design.",
    },
  },
  {
    id: "iti-vocational",
    num: "04",
    t: "ITI & Vocational",
    subtitle: "Vocational & Trade Skills",
    d: "Technical, industrial and job-oriented trainers",
    tags: ["Trade Mastery", "NSQF Aligned", "Electrician", "Fitter", "Automotive", "Welding"],
    accent: "#e11d48",
    badgeClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    details: {
      tagline: "NSQF-aligned, job-oriented trade certifications connecting skilled youth directly to factory floors.",
      about: "Industrial Training Institutes (ITIs) and vocational trades supply the operational backbone of manufacturing and infrastructure. We bridge the final mile by training candidates in specific trade standards, machine tool operations, and industrial safety required for rapid factory floor onboarding.",
      highlights: [
        "Curriculum fully structured to National Skill Qualification Framework (NSQF) standards",
        "Hands-on trade masteries in Electrical, Mechanical, Welding, and Automotive disciplines",
        "Training for campus recruitment drives by Tier-1 and Tier-2 industrial suppliers",
        "Soft skills, workplace discipline, and workplace safety etiquette included in all modules",
      ],
      curriculum: [
        {
          title: "Electrician Trade Skills",
          desc: "Single-phase and 3-phase wiring, transformer testing, conduit routing, earthing systems, and switchgear operation.",
        },
        {
          title: "Fitter & Machinist Skills",
          desc: "Tolerances, precision measurements, lathe and drilling machine operation, assembly fixtures, and thread cutting.",
        },
        {
          title: "Welding & Fabrication",
          desc: "Shielded Metal Arc Welding (SMAW), MIG/MAG techniques, gas cutting, joint beveling, and weld inspection.",
        },
        {
          title: "Automotive Mechanics",
          desc: "Two-wheeler and four-wheeler component servicing, braking systems, diagnostic scanning, and routine maintenance.",
        },
      ],
      careers: [
        "Certified Industrial Electrician",
        "Machine Operator / CNC Machinist",
        "Plant Assembly Line Operator",
        "Automotive Service Technician",
        "Structural Fabricator & Welder",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "ITI candidates (Electrician, Fitter, Welder, MMV, Turner, COPA) and Vocational skill trainees.",
    },
  },
  {
    id: "emerging-technologies",
    num: "05",
    t: "Emerging Technologies",
    subtitle: "Future Skills & Industry 4.0",
    d: "AI, Data Analytics, Python, Cloud, Cybersecurity and Digital Skills",
    tags: ["Artificial Intelligence", "Data Analytics", "Python", "Cloud", "Cybersecurity"],
    accent: "#9333ea",
    badgeClass: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    details: {
      tagline: "Accelerating student readiness for high-growth tech careers in Artificial Intelligence, Cloud, and Cybersecurity.",
      about: "Technology is moving rapidly toward cloud-first, AI-augmented architectures. Delivered with industry tech partners like HCL and GUVI, this flagship programme trains students in the core technical skills that top tech firms and IT service companies recruit for across India.",
      highlights: [
        "Interactive live coding labs in Python, SQL, and Machine Learning algorithms",
        "Real-world data visualization projects using Power BI and Tableau dashboards",
        "Hands-on cloud architecture labs on AWS and Microsoft Azure sandboxes",
        "Cybersecurity defense fundamentals, network security auditing, and ethical hacking basics",
      ],
      curriculum: [
        {
          title: "Python for Data & Automation",
          desc: "Python syntax, OOP concepts, NumPy, Pandas, automated file handling, and REST API integration.",
        },
        {
          title: "Artificial Intelligence & ML",
          desc: "Supervised and unsupervised learning, Scikit-learn, model evaluation, and modern Generative AI tooling.",
        },
        {
          title: "Data Analytics & BI Dashboards",
          desc: "Complex SQL querying, data cleaning pipelines, business KPI design, and executive Power BI reporting.",
        },
        {
          title: "Cloud Computing & Cybersecurity",
          desc: "AWS Cloud Practitioner fundamentals, IAM security, Linux command line, and network vulnerability scanning.",
        },
      ],
      careers: [
        "Data Analyst / Business Intelligence Associate",
        "Junior Python & Automation Developer",
        "Cloud Operations / DevOps Trainee",
        "Cybersecurity Analyst Trainee",
        "AI / ML Technical Associate",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "Engineering, Arts & Science (CS/IT/BCA), and MCA students with an interest in modern software careers.",
    },
  },
  {
    id: "soft-skills",
    num: "06",
    t: "Soft Skills",
    subtitle: "Employability & Career Prep",
    d: "Communication, Aptitude, Verbal, Quantitative and Employability Skills",
    tags: ["Quantitative Aptitude", "Verbal Ability", "Spoken English", "Mock Interviews", "Group Discussion"],
    accent: "#0284c7",
    badgeClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <circle cx="9" cy="10" r="1" />
        <circle cx="12" cy="10" r="1" />
        <circle cx="15" cy="10" r="1" />
      </svg>
    ),
    details: {
      tagline: "The decisive multiplier that turns academic qualifications into confident, successful job offers.",
      about: "Technical knowledge earns the interview, but communication, reasoning speed, and professional confidence win the offer. Our Soft Skills and Aptitude curriculum prepares students for rigorous placement entrance exams, group discussions, and personal HR interviews.",
      highlights: [
        "Extensive drill-down on aptitude test patterns used by TCS, Infosys, Cognizant, and corporate recruiters",
        "Spoken English fluency, neutral pronunciation, and professional presentation workshops",
        "Mock Group Discussions (GDs) with video feedback and detailed rubric evaluation",
        "One-on-one resume crafting, LinkedIn profile optimization, and HR behavioral interview practice",
      ],
      curriculum: [
        {
          title: "Quantitative Aptitude Mastery",
          desc: "Speed math tricks, percentages, profit & loss, ratio & proportion, time & work, permutations, and data interpretation.",
        },
        {
          title: "Logical & Analytical Reasoning",
          desc: "Syllogisms, blood relations, seating arrangements, coding-decoding, logical puzzles, and series completion.",
        },
        {
          title: "Verbal Ability & Reading Comprehension",
          desc: "Grammar fundamentals, sentence correction, reading comprehension speed, critical thinking, and vocabulary building.",
        },
        {
          title: "HR Interview & Group Discussion",
          desc: "STAR method interview answers, elevator pitch, body language, handling stress questions, and salary negotiation.",
        },
      ],
      careers: [
        "Corporate Trainee / Graduate Engineer Trainee (GET)",
        "Campus Placement Recruits across all sectors",
        "Banking & Financial Services Associate",
        "Client Success & Customer Operations Specialist",
        "Business Development Executive",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "Pre-final and Final year students of all academic streams preparing for placement drives.",
    },
  },
  {
    id: "competitive-exams",
    num: "07",
    t: "Competitive Exams",
    subtitle: "Government Exam Training",
    d: "TNPSC, Banking, SSC, UPSC Foundation and other government exam training",
    tags: ["TNPSC", "Banking", "SSC", "UPSC Foundation", "General Studies"],
    accent: "#059669",
    badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    details: {
      tagline: "Structured government exam training empowering students to crack TNPSC, Banking, SSC, and UPSC Foundation.",
      about: "Our Government Exam Training programme equips college students and graduates with systematic preparation for state and central government examinations. Combining concept clarity, speed-solving techniques, current affairs analysis, and full-length mock tests, we build strong foundations for public sector careers.",
      highlights: [
        "Dedicated coaching for TNPSC Group I, II, II-A, IV & VAO examinations",
        "Speed math, reasoning, and English drills tailored for IBPS Banking and SSC CGL/CHSL",
        "UPSC Foundation modules covering Indian Polity, Economy, History, and Geography",
        "Regular OMR / CBT mock tests, current affairs digests, and interview guidance",
      ],
      curriculum: [
        {
          title: "TNPSC & Tamil Nadu State Exams",
          desc: "General Studies, Tamil Eligibility & Scoring, Unit 8 & 9 (Tamil Nadu History, Heritage & Administration), and Aptitude.",
        },
        {
          title: "Banking & SSC Preparation",
          desc: "Quantitative Aptitude shortcuts, Logical Reasoning, Data Interpretation, Banking Awareness, and General English.",
        },
        {
          title: "UPSC Foundation & General Studies",
          desc: "NCERT-to-advanced coverage of Indian Polity, Constitution, Economy, Geography, Science & Technology, and CSAT.",
        },
        {
          title: "Current Affairs & Mock Test Series",
          desc: "Daily news & PIB analysis, state/national schemes, timed practice tests, and performance review sessions.",
        },
      ],
      careers: [
        "TNPSC Group I, II & IV Civil Services",
        "Public Sector Bank PO & Clerk (IBPS / SBI)",
        "SSC CGL, CHSL & Central Government Posts",
        "UPSC Civil Services & State Administrative Roles",
        "Railway (RRB) & Insurance Sector Officers",
      ],
      duration: "Flexible batch schedules tailored to college timetables",
      eligibility: "College students and graduates aspiring for TNPSC, Banking, SSC, UPSC, and other competitive government examinations.",
    },
  },
];

/* ---------- Programme Card (for 6-Card Grid) ---------- */
export function ProgramCard({ program, onViewDetail, onApply }) {
  return (
    <article className="group card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-brand/40">
      {/* Top background accent glow */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full opacity-10 blur-2xl transition-opacity duration-300 group-hover:opacity-25"
        style={{ background: program.accent }}
      />

      <div>
        {/* Header row: Number badge & Subtitle category */}
        <div className="flex items-center justify-between gap-3">
          <span className="font-display flex h-10 w-10 items-center justify-center rounded-xl font-bold text-sm bg-soft t-brand border bd-line">
            {program.num}
          </span>
          <span className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${program.badgeClass}`}>
            {program.subtitle}
          </span>
        </div>

        {/* Icon & Title */}
        <div className="mt-5 flex items-start gap-3.5">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
            style={{
              background: `color-mix(in srgb, ${program.accent} 12%, transparent)`,
              color: program.accent,
            }}
          >
            {program.icon}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display t-ink text-xl font-bold tracking-tight">
              {program.t}
            </h3>
            <p className="t-muted text-xs font-medium">Industry-Ready Track</p>
          </div>
        </div>

        {/* Description requested by user */}
        <p className="t-muted mt-4 text-sm leading-relaxed">
          {program.d}
        </p>

        {/* Domain Tags / Subject pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {program.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-soft/70 px-2.5 py-1 text-xs font-medium t-ink/80 border bd-line"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex items-center gap-3 pt-4 border-t bd-line">
        <button
          onClick={() => onViewDetail(program.id)}
          className="btn-ghost flex-1 justify-center text-sm py-2 px-3 font-semibold group-hover:border-brand/60 group-hover:text-brand transition-colors"
        >
          View detail →
        </button>
        <button
          onClick={() => onApply(program.t)}
          className="btn text-sm py-2 px-4 font-semibold"
        >
          Apply
        </button>
      </div>
    </article>
  );
}

/* ---------- Programme Detail Page View ---------- */
export function ProgrammeDetailPage({
  program,
  onBack,
  onApply,
  allPrograms,
  onSelectProgram,
}) {
  if (!program) return null;

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-12 animate-fadeIn">
      {/* Back button & Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b bd-line">
        <button
          onClick={onBack}
          className="btn-ghost inline-flex items-center gap-2 py-2 px-4 text-sm font-semibold shadow-sm hover:border-brand"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to all programmes
        </button>

        <nav className="flex items-center gap-2 text-xs sm:text-sm t-muted" aria-label="Breadcrumb">
          <button onClick={onBack} className="hover:t-brand font-medium">Home</button>
          <span>/</span>
          <button onClick={onBack} className="hover:t-brand font-medium">Programmes</button>
          <span>/</span>
          <span className="t-ink font-semibold">{program.t}</span>
        </nav>
      </div>

      {/* Hero Banner */}
      <div className="relative mt-8 overflow-hidden rounded-[2.5rem] card border p-8 md:p-12 shadow-lg">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: program.accent }}
        />

        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display flex h-9 w-9 items-center justify-center rounded-xl font-bold text-sm bg-soft t-brand border bd-line">
              {program.num}
            </span>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${program.badgeClass}`}>
              {program.subtitle}
            </span>
            <span className="rounded-full bg-goldsoft t-gold px-3 py-1 text-xs font-semibold">
              Industry Aligned
            </span>
          </div>

          <h1 className="font-display t-ink mt-5 text-3xl font-extrabold sm:text-4xl md:text-5xl tracking-tight">
            {program.t}
          </h1>

          <p className="mt-3 text-lg font-semibold t-brand">
            {program.details.tagline}
          </p>

          <p className="t-muted mt-4 text-base leading-relaxed">
            {program.details.about}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => onApply(program.t)}
              className="btn text-base px-7 py-3 font-bold shadow-md"
            >
              Apply for {program.t}
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Curriculum & Highlights (Left) + Quick Facts & Career Roles (Right) */}
      <div className="mt-12 grid gap-10 lg:grid-cols-12 items-start">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 space-y-10">
          {/* Domains Covered */}
          <div className="card rounded-3xl p-7 md:p-8">
            <h2 className="font-display t-ink text-xl font-bold sm:text-2xl">
              Specializations & Covered Domains
            </h2>
            <p className="t-muted mt-2 text-sm">
              Comprehensive practical subject coverage designed to build foundational and advanced capabilities:
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {program.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-xl bg-soft px-3.5 py-2 text-sm font-semibold t-ink border bd-line"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: program.accent }} />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Detailed Curriculum Modules */}
          <div className="card rounded-3xl p-7 md:p-8">
            <h2 className="font-display t-ink text-xl font-bold sm:text-2xl">
              Curriculum & Practical Syllabus Breakdown
            </h2>
            <p className="t-muted mt-2 text-sm">
              Modular syllabus structured for high-engagement learning, lab exercises, and capstone project deliverables:
            </p>

            <div className="mt-6 space-y-4">
              {program.details.curriculum.map((mod, idx) => (
                <div
                  key={mod.title}
                  className="rounded-2xl border bd-line bg-app p-5 transition-colors hover:border-brand/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-soft text-xs font-bold t-brand">
                      {idx + 1}
                    </span>
                    <h3 className="font-display t-ink text-base font-bold sm:text-lg">
                      {mod.title}
                    </h3>
                  </div>
                  <p className="t-muted mt-2.5 pl-10 text-sm leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Training Highlights */}
          <div className="card rounded-3xl p-7 md:p-8">
            <h2 className="font-display t-ink text-xl font-bold sm:text-2xl">
              Key Programme Highlights & Methodology
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {program.details.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-3 rounded-2xl bg-soft/60 p-4 border bd-line">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="t-ink text-sm leading-snug font-medium">
                    {h}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Facts Card */}
          <div className="card rounded-3xl p-6 md:p-7 shadow-sm">
            <h3 className="font-display t-ink text-lg font-bold border-b bd-line pb-3">
              Programme Overview
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="t-muted text-xs font-semibold uppercase tracking-wider">Duration</dt>
                <dd className="t-ink font-semibold mt-1">{program.details.duration}</dd>
              </div>
              <div className="border-t bd-line pt-3">
                <dt className="t-muted text-xs font-semibold uppercase tracking-wider">Delivery Mode</dt>
                <dd className="t-ink font-semibold mt-1">On-Campus Interactive Workshops + Hands-on Experience</dd>
              </div>
              <div className="border-t bd-line pt-3">
                <dt className="t-muted text-xs font-semibold uppercase tracking-wider">Eligibility</dt>
                <dd className="t-muted font-medium mt-1 leading-relaxed text-xs">
                  {program.details.eligibility}
                </dd>
              </div>
              <div className="border-t bd-line pt-3">
                <dt className="t-muted text-xs font-semibold uppercase tracking-wider">Certification</dt>
                <dd className="t-ink font-semibold mt-1">Certificate of Completion / Industry Verified</dd>
              </div>
            </dl>

            <button
              onClick={() => onApply(program.t)}
              className="btn mt-6 w-full justify-center py-3 font-bold text-sm shadow-md"
            >
              Enrol for this track
            </button>
          </div>

          {/* Career Roles Card */}
          <div className="card rounded-3xl p-6 md:p-7 shadow-sm">
            <h3 className="font-display t-ink text-lg font-bold border-b bd-line pb-3">
              Target Career Opportunities
            </h3>
            <p className="t-muted mt-3 text-xs leading-relaxed">
              Equips students for immediate hiring across leading tech, corporate, and core industry employers:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {program.details.careers.map((career) => (
                <span
                  key={career}
                  className="rounded-full bg-soft px-3 py-1 text-xs font-medium t-ink border bd-line"
                >
                  {career}
                </span>
              ))}
            </div>
          </div>

          {/* Direct Help / Institutional Inquiry */}
          <div className="rounded-3xl p-6 border bd-line bg-goldsoft/50 shadow-sm">
            <p className="font-display t-gold text-xs font-bold uppercase tracking-wider">College & University Heads</p>
            <h4 className="font-display t-ink mt-1.5 text-base font-bold">Plan a batch for your campus</h4>
            <p className="t-muted mt-2 text-xs leading-relaxed">
              We coordinate customized batches with state university guidelines and corporate training schedules.
            </p>
            <div className="mt-4 space-y-1.5 text-xs font-semibold t-ink">
              <p>📞 <a href="tel:+917010764587" className="hover:t-brand">+91 70107 64587</a></p>
              <p>✉️ <a href="mailto:veera.ved444@gmail.com" className="hover:t-brand">veera.ved444@gmail.com</a></p>
            </div>
          </div>
        </div>
      </div>

      {/* Explore Other Programmes Navigation Section */}
      <div className="mt-16 pt-12 border-t bd-line">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display t-ink text-2xl font-bold">
              Explore Other Programmes
            </h2>
            <p className="t-muted text-sm mt-1">Browse our five other specialized training tracks</p>
          </div>
          <button
            onClick={onBack}
            className="btn-ghost text-sm py-2 px-4 font-semibold"
          >
            View all 6 tracks
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {allPrograms
            .filter((p) => p.id !== program.id)
            .map((p) => (
              <div
                key={p.id}
                onClick={() => onSelectProgram(p.id)}
                className="card group cursor-pointer rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold t-brand bg-soft px-2 py-0.5 rounded-lg border bd-line">
                    Track {p.num}
                  </span>
                  <span className="text-xs t-muted font-medium group-hover:t-brand transition-colors">
                    Learn more →
                  </span>
                </div>
                <h3 className="font-display t-ink mt-3 font-bold text-lg group-hover:t-brand transition-colors">
                  {p.t}
                </h3>
                <p className="t-muted mt-1.5 text-xs line-clamp-2 leading-relaxed">
                  {p.d}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

