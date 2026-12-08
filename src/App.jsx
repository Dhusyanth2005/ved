import { useState, useEffect } from "react";
import logoLight from "./assets/logo.webp";
import logoDark from "./assets/logo-dark.webp";
import logoAncit from "./assets/partners/ancit.png";
import logoHcl from "./assets/partners/hcl.png";
import logoHclGuvi from "./assets/partners/hclguvi.webp";
import logoImarticus from "./assets/partners/Imarticus.webp";
import logoScopik from "./assets/partners/scopik.png";
import logoTcil from "./assets/partners/tcil.png";
import logoTnskill from "./assets/partners/tnskill.png";
import footerBg from "./assets/footerbg.webp";
import footerBgDark from "./assets/footerbgdark.webp";
import founderImg from "./assets/founder.webp";
import heroLabNagercoil from "./assets/hero-lab-nagercoil.webp";
import heroPlacement from "./assets/hero-placement-interview.webp";
import heroCert from "./assets/hero-certificate-ceremony.webp";
import heroSeminar from "./assets/hero-seminar-speaker.webp";
import heroLabMayil from "./assets/hero-lab-mayiladuthurai.webp";
import campusStageGroup from "./assets/campus-stage-group.webp";
import campusClassroom from "./assets/campus-classroom-session.webp";
import gallery2 from "./assets/gallery/gallery-2.webp";
import gallery3 from "./assets/gallery/gallery-3.webp";
import gallery4 from "./assets/gallery/gallery-4.webp";
import gallery5 from "./assets/gallery/gallery-5.webp";
import gallery6 from "./assets/gallery/gallery-6.webp";
import gallery7 from "./assets/gallery/gallery-7.webp";
import { MapPin, Phone, Mail, ArrowUp, ArrowRight, Building2, Users, Award, GraduationCap } from "lucide-react";
import StaggeredMenu from "./StaggeredMenu";
import ThemeSwitch from "./ThemeSwitch";
import AccordionGallery from "./AccordionGallery";
import { PROGRAMS, ProgramCard, ProgrammeDetailPage } from "./Programmes";
import { submitApplication } from "./api";
export { submitApplication } from "./api";

/* ---------- Images (Real campus training & placement photographs) ---------- */
const HERO_SLIDES = [
  { src: heroLabNagercoil, label: "Hands-on computer & digital labs" },
  { src: heroCert, label: "Recognized skill completion certificates" },
  { src: heroSeminar, label: "College seminars & career orientation" },
  { src: heroLabMayil, label: "Practical classroom & workshop batches" },
];
const GALLERY_ITEMS = [
  { image: gallery2, alt: "Interactive student session in college classroom" },
  { image: gallery3, alt: "Training batch group photograph with mentor" },
  { image: gallery4, alt: "Campus placement drives & selection letters" },
  { image: gallery5, alt: "Students participating in classroom training" },
  { image: gallery6, alt: "University auditorium group with industry partners" },
  { image: gallery7, alt: "Students practicing in computer lab" },
];
const IMG = {
  hero: heroLabNagercoil,
  corporate: campusStageGroup,
  scheme: heroLabMayil,
  soft: campusClassroom,
  entre: heroCert,
  career: heroPlacement,
  cta: heroLabNagercoil,
};

/* ---------- Content ---------- */
const SERVICES = [
  { t: "Corporate training & upskilling", d: "Hands-on workshops that keep teams current with the tools and practices their industry uses today.", pts: ["Role-based workshops for staff and trainees", "On-site or at partner centres", "Assessments and completion certificates"], img: campusStageGroup },
  { t: "Government scheme implementation", d: "Worked in Naan Mudhalvan and government exam training for Banking, SSC, TNPSC, UPSC Foundation, and other competitive exams.", pts: ["Naan Mudhalvan projects", "Banking, SSC & TNPSC prep", "UPSC Foundation & competitive exams"], img: heroLabMayil },
  { t: "Soft skills & personality development", d: "Communication, confidence and interview readiness for first-time job seekers.", pts: ["Spoken English and presentation practice", "Group discussion and mock interviews", "Workplace etiquette and teamwork"], img: campusClassroom },
  { t: "Entrepreneurship development", d: "From idea to first customer: planning, costing, registrations and pitching.", pts: ["Business idea validation", "Costing, pricing and basic finance", "Registrations, schemes and funding routes"], img: heroCert },
  { t: "Career counselling & job placement", d: "One-to-one guidance and employer connections that turn a certificate into a job.", pts: ["Course and career path guidance", "Resume and profile building", "Employer introductions and drives"], img: heroPlacement },
];


const STEPS = [
  ["Enrol", "Share your details and pick a programme that fits your degree and goals."],
  ["Learn", "Trainers with industry experience teach in your own campus or at our partner centres."],
  ["Practise", "Case work, mock documentation and presentations replace passive lectures."],
  ["Get placed", "Counselling and employer introductions turn your certificate into a job."],
];

const VALUES = [
  ["Integrity", "We uphold the highest standards of transparency and ethics."],
  ["Inclusivity", "We believe in equal opportunities for all."],
  ["Excellence", "We strive for superior quality in training and service delivery."],
  ["Innovation", "We embrace modern methods and technologies in skill development."],
];

const MILESTONES = [
  { y: "2022", p: ["Logistics project for universities", "MSU, MKU, MTU, BRU, TVU and more"] },
  { y: "2023", p: ["Logistics project for universities", "MSU, MKU, MTU, BRU, TVU and more"] },
  { y: "2024", p: ["Logistics project for universities", "MSU, MKU, MTU, BRU, TVU and more"] },
  { y: "2025", p: ["Arts: HCL-GUVI, HCL, SCOPIK", "Engineering: HCL-GUVI, TCIL and more"] },
];

const PARTNER_LOGOS = [
  { name: "TN Skill", logo: logoTnskill, label: "Tamil Nadu Skill Development Corporation" },
  { name: "HCL", logo: logoHcl, label: "HCL Technologies" },
  { name: "HCL GUVI", logo: logoHclGuvi, label: "HCL GUVI" },
  { name: "Imarticus Learning", logo: logoImarticus, label: "Imarticus Learning" },
  { name: "ANCIT", logo: logoAncit, label: "ANCIT Consulting" },
  { name: "TCIL", logo: logoTcil, label: "TCIL (Telecommunications Consultants India Limited)" },
  { name: "SCOPIK", logo: logoScopik, label: "SCOPIK Edutech" },
];

const ICONS = [
  "M3 7h18v12H3zM9 7V5h6v2M3 12h18",
  "M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18",
  "M4 5h16v11H9l-5 4z",
  "M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5V15h8v-1.5A6 6 0 0012 3z",
  "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
];
const Icon = ({ i, className = "" }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICONS[i]} /></svg>
);

function Marquee({ items, speed = 32 }) {
  // Repeat items 4 times so marquee animation over -50% is mathematically seamless
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden py-2">
      <div
        className="marquee flex w-max items-center gap-5 sm:gap-7 pr-5 sm:pr-7"
        style={{ animationDuration: `${speed}s` }}
      >
        {row.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="group relative flex h-20 w-44 sm:h-24 sm:w-56 shrink-0 items-center justify-center rounded-2xl bg-white px-6 py-3.5 shadow-sm border border-slate-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-brand/40 dark:bg-white dark:border-white/10"
            title={item.label || item.name}
          >
            <img
              src={item.logo}
              alt={item.name}
              className="max-h-12 max-w-[130px] sm:max-h-14 sm:max-w-[160px] object-contain transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const PROGRAM_OPTIONS = [
  ...PROGRAMS.map((p) => p.t),
  "Corporate training & upskilling",
  "Entrepreneurship development",
  "Other",
];

const MENU_ITEMS = [
  { label: "About", ariaLabel: "About VED Agency", link: "#about" },
  { label: "Services", ariaLabel: "Our training services", link: "#services" },
  { label: "Programmes", ariaLabel: "Training programmes", link: "#programs" },
  { label: "Journey", ariaLabel: "Our journey and milestones", link: "#journey" },
  { label: "Contact", ariaLabel: "Contact us", link: "#contact" },
];

const LinkedInIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

const SOCIAL_ITEMS = [
  { label: "LinkedIn", link: "https://www.linkedin.com/in/ved-agency-336072455/" },
  { label: "+91 70107 64587", link: "tel:+917010764587" },
  { label: "veera.ved444@gmail.com", link: "mailto:veera.ved444@gmail.com" },
  { label: "veera.balumvb@gmail.com", link: "mailto:veera.balumvb@gmail.com" },
  { label: "Tamil Nadu, India", link: "#contact" },
];

const EMPTY = { name: "", dob: "", gender: "", phone: "", email: "", college: "", degree: "", year: "", city: "", program: "", message: "" };

/* ---------- Small pieces ---------- */
const Logo = ({ dark = false, className = "h-14 w-auto object-contain sm:h-16 md:h-[4.5rem]" }) => (
  <img
    src={dark ? logoDark : logoLight}
    alt="VED Agency - Skill Development"
    className={className}
  />
);

function Img({ src, alt = "", className = "" }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`bg-soft overflow-hidden ${className}`}>
      {!bad && <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className="h-full w-full object-cover" />}
    </div>
  );
}

const Heading = ({ title, text, center }) => (
  <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
    <h2 className="font-display t-ink text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
    {text && <p className="t-muted mt-3 text-lg leading-relaxed">{text}</p>}
  </div>
);

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="t-ink mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
}

/* Hero photos as a fanned card deck: the top card swipes away and drops to the back */
function HeroStack({ slides, interval = 4200 }) {
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const L = slides.length;

  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let t;
    const id = setInterval(() => {
      setLeaving(true);
      t = setTimeout(() => { setN((v) => v + 1); setLeaving(false); }, 700);
    }, interval);
    return () => { clearInterval(id); clearTimeout(t); };
  }, [interval, paused]);

  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-md md:ml-auto md:mr-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* decorative shapes */}
      <div className="bg-goldsoft absolute -right-3 -top-4 h-36 w-36 rotate-12 rounded-[2rem]" />
      <div className="bd-line absolute -bottom-4 right-6 h-24 w-24 rotate-12 rounded-3xl border-2" />

      {slides.map((sl, i) => {
        const p = (((i - n) % L) + L) % L;
        const out = p === 0 && leaving;
        const transform = out
          ? "translate(95%, -6%) rotate(16deg)"
          : `translate(${p * 11}%, ${-p * 2.5}%) scale(${1 - p * 0.05}) rotate(${p * 3.5}deg)`;
        return (
          <div
            key={i}
            className="absolute bottom-0 left-0 h-[92%] w-[76%] overflow-hidden rounded-[2rem] rounded-tr-[5rem] shadow-2xl ring-4"
            style={{
              "--tw-ring-color": "var(--surface)",
              transform,
              opacity: out ? 0 : 1,
              zIndex: L - p,
              filter: `brightness(${1 - p * 0.1})`,
              transformOrigin: "bottom left",
              transition: p === L - 1 && !out ? "transform 0s, opacity .5s, filter .7s" : "transform .7s cubic-bezier(.3,.8,.3,1), opacity .6s ease, filter .7s",
            }}
          >
            <Img src={sl.src} alt={sl.label} className="h-full w-full" />
            <div className="absolute inset-x-0 bottom-0 p-5 pt-16 text-white" style={{ background: "linear-gradient(to top, rgba(8,14,32,.85), transparent)" }}>
              <p className="font-display text-lg font-bold leading-snug">{sl.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Apply modal ---------- */
function ApplyModal({ open, onClose, defaultProgram }) {
  const [f, setF] = useState(() => ({ ...EMPTY, program: defaultProgram || "" }));
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setF({ ...EMPTY, program: defaultProgram || "" });
      setErr({});
      setDone(null);
      setSubmitting(false);
      setSubmitError("");
    }
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && !submitting && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose, submitting]);

  if (!open) return null;
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (f.name.trim().length < 2) e.name = "Enter your full name.";
    if (!f.dob) e.dob = "Select your date of birth.";
    if (!f.gender) e.gender = "Select one option.";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\s|-/g, ""))) e.phone = "Enter a 10-digit Indian mobile number.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (f.college.trim().length < 2) e.college = "Enter your college or university.";
    if (!f.degree.trim()) e.degree = "Enter your degree or course.";
    if (!f.year) e.year = "Select your year.";
    if (!f.program) e.program = "Choose a programme.";
    setErr(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      await submitApplication({
        ...f,
        submittedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      });
      setDone(f);
    } catch (error) {
      console.error("Submission failed:", error);
      setSubmitError("Failed to submit application. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="apply-title">
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />

      <div className="bg-surface bd-line relative flex h-[95dvh] w-full flex-col overflow-hidden rounded-t-3xl border-0 shadow-2xl sm:h-auto sm:max-h-[92vh] sm:max-w-2xl sm:rounded-3xl sm:border">

        {/* Drag handle — mobile only */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-slate-300/60" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between border-b bd-line px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2 id="apply-title" className="font-display t-ink text-lg font-bold sm:text-xl">
              {done ? "Application received" : "Apply for a programme"}
            </h2>
            <p className="t-muted mt-0.5 text-xs sm:text-sm">
              {done ? "Our team will contact you shortly." : "Fill in your details and we will get in touch."}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="t-muted hover:t-ink ml-3 shrink-0 rounded-full p-2 focus:outline-none focus:ring-4 ring-brand"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {done ? (
          <div className="overflow-y-auto px-6 py-10 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </div>
            <p className="t-muted">
              Thank you, <b className="t-ink">{done.name}</b>. We have noted your interest in{" "}
              <b className="t-ink">{done.program}</b> and will reach you on{" "}
              <b className="t-ink">{done.phone}</b> or <b className="t-ink">{done.email}</b>.
            </p>
            <button onClick={onClose} className="btn mt-6">Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
            {/* Scrollable fields */}
            <div className="grid flex-1 gap-3 overflow-y-auto px-5 py-4 sm:gap-4 sm:grid-cols-2 sm:px-6 sm:py-6">
              <Field label="Full name" error={err.name}>
                <input className="field" value={f.name} onChange={set("name")} placeholder="As on your certificate" />
              </Field>
              <Field label="Date of birth" error={err.dob}>
                <input type="date" className="field" value={f.dob} onChange={set("dob")} />
              </Field>
              <Field label="Gender" error={err.gender}>
                <select className="field" value={f.gender} onChange={set("gender")}>
                  <option value="">Select</option><option>Female</option><option>Male</option><option>Other</option>
                </select>
              </Field>
              <Field label="Mobile number" error={err.phone}>
                <input type="tel" inputMode="numeric" className="field" value={f.phone} onChange={set("phone")} placeholder="98765 43210" />
              </Field>
              <Field label="Email" error={err.email}>
                <input type="email" className="field" value={f.email} onChange={set("email")} placeholder="you@example.com" />
              </Field>
              <Field label="City / District">
                <input className="field" value={f.city} onChange={set("city")} placeholder="e.g. Madurai" />
              </Field>
              <Field label="College / University" error={err.college}>
                <input className="field" value={f.college} onChange={set("college")} />
              </Field>
              <Field label="Degree / Course" error={err.degree}>
                <input className="field" value={f.degree} onChange={set("degree")} placeholder="e.g. B.Com, B.E. Mechanical" />
              </Field>
              <Field label="Year of study" error={err.year}>
                <select className="field" value={f.year} onChange={set("year")}>
                  <option value="">Select</option><option>1st year</option><option>2nd year</option>
                  <option>3rd year</option><option>4th year</option><option>Graduated</option>
                </select>
              </Field>
              <Field label="Programme" error={err.program}>
                <select className="field" value={f.program} onChange={set("program")}>
                  <option value="">Select</option>
                  {PROGRAM_OPTIONS.map((p) => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Anything we should know? (optional)">
                  <textarea rows={3} className="field" value={f.message} onChange={set("message")} />
                </Field>
              </div>
            </div>

            {/* Sticky footer with safe-area padding for iPhone home bar */}
            <div
              className="flex items-center justify-between gap-3 border-t bd-line px-5 py-4 sm:px-6"
              style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
            >
              <div>
                {submitError && (
                  <p className="text-xs text-rose-500 font-medium">{submitError}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="t-muted hover:t-ink rounded-xl px-4 py-2.5 text-sm font-medium transition-opacity disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn min-w-[155px] justify-center transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Submit application"
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const s = localStorage.getItem("ved-theme");
      if (s) return s;
    } catch {
      /* ignore localStorage access errors */
    }
    return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [open, setOpen] = useState(false);
  const [program, setProgram] = useState("");
  const apply = (p = "") => { setProgram(p); setOpen(true); };

  const [activeProgramId, setActiveProgramId] = useState(() => {
    if (typeof window !== "undefined" && window.location.hash.startsWith("#programme-")) {
      return window.location.hash.replace("#programme-", "");
    }
    return null;
  });

  const scrollToSection = (id = "programs") => {
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else if (attempts < 5) {
        attempts++;
        setTimeout(tryScroll, 40);
      }
    };
    setTimeout(tryScroll, 50);
  };

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash;
      if (h.startsWith("#programme-")) {
        setActiveProgramId(h.replace("#programme-", ""));
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setActiveProgramId(null);
        if (h && h.length > 1) {
          const target = h.replace("#", "");
          scrollToSection(target);
        }
      }
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const openProgramDetail = (id) => {
    setActiveProgramId(id);
    window.location.hash = `#programme-${id}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProgramDetail = () => {
    setActiveProgramId(null);
    window.location.hash = "#programs";
    scrollToSection("programs");
  };

  const activeProgram = PROGRAMS.find((p) => p.id === activeProgramId);
  const toggle = () => setTheme((t) => {
    const n = t === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("ved-theme", n);
    } catch {
      /* ignore localStorage write errors */
    }
    return n;
  });
  const dark = theme === "dark";

  return (
    <div data-theme={theme} className="bg-app t-muted font-body min-h-screen antialiased transition-colors duration-300">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        [data-theme=light]{--bg:#f6f8fc;--surface:#ffffff;--soft:#eaf0fb;--ink:#0f1b3d;--muted:#506080;--line:#dfe6f2;--brand:#2a3fd1;--brand-ink:#ffffff;--gold:#a8680f;--goldsoft:#fbf0dc}
        [data-theme=dark]{--bg:#0a1020;--surface:#111a30;--soft:#16223f;--ink:#eaf0ff;--muted:#a1afcd;--line:#223256;--brand:#7a8fff;--brand-ink:#0a1020;--gold:#e8b765;--goldsoft:#2b2315}
        .font-display{font-family:'Inter',-apple-system,BlinkMacSystemFont,'SF Pro Display','SF Pro Text','Segoe UI',Roboto,sans-serif;letter-spacing:-0.025em}
        .font-body{font-family:'Inter',-apple-system,BlinkMacSystemFont,'SF Pro Text','SF Pro Display','Segoe UI',Roboto,sans-serif}
        .bg-app{background:var(--bg)} .bg-surface{background:var(--surface)} .bg-soft{background:var(--soft)} .bg-goldsoft{background:var(--goldsoft)}
        .t-ink{color:var(--ink)} .t-muted{color:var(--muted)} .t-brand{color:var(--brand)} .t-gold{color:var(--gold)}
        .bd-line{border-color:var(--line)} .ring-brand:focus{box-shadow:0 0 0 4px color-mix(in srgb,var(--brand) 30%,transparent)}
        .btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;border-radius:.875rem;background:var(--brand);color:var(--brand-ink);padding:.7rem 1.4rem;font-weight:600;font-size:.95rem;transition:filter .2s,transform .2s}
        .btn:hover{filter:brightness(1.08)} .btn:focus-visible{outline:none;box-shadow:0 0 0 4px color-mix(in srgb,var(--brand) 35%,transparent)}
        .btn-shine{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;overflow:hidden;cursor:pointer;border-radius:9999px;border:3px solid #ffffff4d;background:var(--brand);color:var(--brand-ink);padding:.5rem 1.25rem;font-size:15px;font-weight:700;box-shadow:0 10px 20px rgba(0,0,0,.2);transition:all .3s ease-in-out;outline:none;white-space:nowrap}
        .btn-shine .icon{width:22px;height:22px;transition:all .3s ease-in-out}
        .btn-shine:hover{transform:scale(1.05);border-color:#fff9}
        .btn-shine:hover .icon{transform:translateX(4px)}
        .btn-shine:focus-visible{box-shadow:0 0 0 4px color-mix(in srgb,var(--brand) 40%,transparent)}
        .btn-shine::before{content:"";position:absolute;top:0;left:-100px;width:100px;height:100%;opacity:.6;background-image:linear-gradient(120deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.8),rgba(255,255,255,0) 70%)}
        .btn-shine:hover::before{animation:shine 1.5s ease-out infinite}
        @keyframes shine{0%{left:-100px}60%{left:100%}to{left:100%}}
        @media (prefers-reduced-motion:reduce){.btn-shine:hover::before{animation:none}.btn-shine:hover{transform:none}}
        .btn-ghost{display:inline-flex;align-items:center;border-radius:.875rem;border:1px solid var(--line);background:var(--surface);color:var(--ink);padding:.7rem 1.4rem;font-weight:600;font-size:.95rem}
        .btn-ghost:hover{border-color:var(--brand);color:var(--brand)}
        .field{width:100%;border-radius:.75rem;border:1px solid var(--line);background:var(--bg);color:var(--ink);padding:.6rem .85rem;font-size:.9rem;outline:none}
        .field:focus{border-color:var(--brand);box-shadow:0 0 0 4px color-mix(in srgb,var(--brand) 22%,transparent)}
        .card{background:var(--surface);border:1px solid var(--line)}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .marquee{animation:marquee 28s linear infinite} .marquee:hover{animation-play-state:paused} .marquee-rev{animation-direction:reverse}
        .marquee-mask{-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
        @media (prefers-reduced-motion:reduce){.marquee{animation:none}}
        html{scroll-behavior:smooth} @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
        @keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
        .rise{animation:rise .8s cubic-bezier(.2,.7,.2,1) both} .rise2{animation:rise .8s .15s cubic-bezier(.2,.7,.2,1) both}
        @media (prefers-reduced-motion:reduce){.rise,.rise2{animation:none}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        .animate-fadeIn{animation:fadeIn .35s cubic-bezier(.2,.7,.2,1) both}
      `}</style>

      {/* Nav with Staggered Menu */}
      <StaggeredMenu
        position="right"
        isFixed={true}
        items={MENU_ITEMS}
        socialItems={SOCIAL_ITEMS}
        displaySocials={true}
        displayItemNumbering={true}
        colors={dark ? ["#16223f", "#2b2315", "#2a3fd1"] : ["#dfe6f2", "#fbf0dc", "#2a3fd1"]}
        accentColor={dark ? "#7a8fff" : "#2a3fd1"}
        menuButtonColor={dark ? "#eaf0ff" : "#0f1b3d"}
        openMenuButtonColor={dark ? "#eaf0ff" : "#0f1b3d"}
        onApply={() => apply()}
        applyButtonText="Apply for a programme"
        logoNode={
          <a
            href="#top"
            onClick={() => {
              if (activeProgramId) setActiveProgramId(null);
            }}
            className="flex items-center py-1 transition-opacity hover:opacity-90"
            aria-label="VED Agency - Skill Development"
          >
            <Logo dark={dark} />
          </a>
        }
        headerCenter={
          <nav className="flex items-center gap-7 text-[13px] sm:text-[13.5px] font-medium pt-1.5">
            {MENU_ITEMS.map((it) => (
              <a
                key={it.link}
                href={it.link}
                onClick={() => {
                  if (activeProgramId) {
                    setActiveProgramId(null);
                    const target = it.link.replace("#", "");
                    scrollToSection(target);
                  }
                }}
                className="t-muted hover:t-brand font-medium transition-colors py-1"
              >
                {it.label}
              </a>
            ))}
          </nav>
        }
        headerRight={
          <>
            <ThemeSwitch dark={dark} onToggle={toggle} />
            <button
              onClick={() => apply()}
              className="btn-shine sm-nav-apply-btn"
            >
              Apply now
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </>
        }
      />

      {activeProgram ? (
        <main className="pt-24 sm:pt-28 md:pt-32 pb-16">
          <ProgrammeDetailPage
            program={activeProgram}
            onBack={closeProgramDetail}
            onApply={apply}
            allPrograms={PROGRAMS}
            onSelectProgram={openProgramDetail}
          />
        </main>
      ) : (
        <>
          {/* Hero */}
      <section id="top" className="relative overflow-hidden pt-20 sm:pt-24 md:pt-28 scroll-mt-0">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl" style={{ background: "var(--soft)" }} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-12 md:py-24">
          <div className="rise md:col-span-6">
            <p className="bg-goldsoft t-gold inline-block rounded-full px-4 py-1.5 text-sm font-semibold">Skill development agency, Tamil Nadu</p>
            <h1 className="font-display t-ink mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Training that gets graduates ready for the job they want.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">
              We bring practical, industry-relevant training to universities, colleges and companies, so education and employment finally speak the same language.
            </p>
            <div className="mt-8 flex gap-3">
              <button onClick={() => apply()} className="btn flex-1 justify-center">Apply for a programme</button>
              <a href="#programs" className="btn-ghost flex-1 justify-center text-center">Explore programmes</a>
            </div>
            <p className="mt-8 text-sm">For youth, women and working professionals.</p>
          </div>

          <div className="rise2 relative md:col-span-6">
            <HeroStack slides={HERO_SLIDES} />
          </div>
        </div>

      </section>

      {/* Partners marquee */}
      <section aria-label="Past Collaborations" className="bd-line bg-surface relative overflow-hidden border-y py-12 sm:py-14">
        <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
          <div>
            <p className="bg-goldsoft t-gold inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Past Project Experience
            </p>
            <h2 className="font-display t-ink mt-2 text-2xl font-bold sm:text-3xl">
              Past Project Collaborations & Deliveries
            </h2>
          </div>
          <p className="t-muted max-w-md text-sm">
            Reflecting state initiatives and industry organizations where we have successfully delivered training batches, workshops, and student enablement projects in past academic years.
          </p>
        </div>
        <Marquee items={PARTNER_LOGOS} speed={32} />
        <div className="mx-auto max-w-6xl px-5 mt-4">
          <p className="text-[11px] t-muted text-center sm:text-left opacity-75">
            * All logos and trademarks belong to their respective owners and represent past completed project deliveries.
          </p>
        </div>
      </section>

      {/* About & Founder Profile */}
      <section id="about" className="mx-auto max-w-6xl px-5 py-20 scroll-mt-10 sm:scroll-mt-12 md:scroll-mt-14">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Founder Profile Card (replaces current lecture hall image) */}
          <div className="lg:col-span-5">
            <div className="relative group overflow-hidden rounded-[2.5rem] rounded-tl-[6rem] shadow-2xl card border bd-line">
              <div className="aspect-[4/5] w-full overflow-hidden relative">
                <Img
                  src={founderImg}
                  alt="M. Veerabalu, B.Tech. IT - Founder of VED Agency"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                {/* Bottom Nameplate */}
                <div className="absolute bottom-0 inset-x-0 p-6 text-white">
                  <span className="bg-amber-400 text-slate-950 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                    Founder & Director
                  </span>
                  <h3 className="font-display text-2xl font-bold leading-tight text-white">
                    M. VEERABALU
                  </h3>
                  <p className="text-xs text-amber-200 font-medium">
                    B.Tech. IT • 14+ Years (Academic & Training)
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-slate-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Virudhunagar, Tamil Nadu</span>
                    </p>
                    <a
                      href="https://www.linkedin.com/in/ved-agency-336072455/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="VED Agency on LinkedIn"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/20 hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                    >
                      <LinkedInIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Leadership Narrative, Vision & Mission */}
          <div className="lg:col-span-7">
            <p className="bg-goldsoft t-gold inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider mb-3">
              Leadership & Vision
            </p>
            <Heading
              title="We close the gap between the classroom and the workplace"
              text="Founded and led by Mr. M. Veera Balu, B.Tech. IT, VED Agency brings over 14+ years of dedicated academic mentorship and industrial training excellence to colleges and universities across South India."
            />
            <p className="t-muted text-sm leading-relaxed mt-4">
              Headquartered in Virudhunagar, Tamil Nadu, we bridge the critical gap between college curriculums and corporate hiring standards through hands-on practical labs, state skilling initiatives, and career transformation workshops.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="card rounded-2xl p-5 border bd-line hover:border-brand/40 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                  <h3 className="font-display t-brand text-lg font-bold">Vision</h3>
                </div>
                <p className="text-sm t-muted leading-relaxed">
                  A leading catalyst for sustainable skill development, enabling a skilled, confident, and day-one job-ready workforce.
                </p>
              </div>
              <div className="card rounded-2xl p-5 border bd-line hover:border-gold/40 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  <h3 className="font-display t-gold text-lg font-bold">Mission</h3>
                </div>
                <ul className="list-disc space-y-1.5 pl-4 text-sm t-muted leading-relaxed">
                  <li>Market-driven technical training for youth and women.</li>
                  <li>Direct partnerships with universities & government bodies.</li>
                  <li>Entrepreneurship and career placement enablement.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip: Trained 256+ Colleges and 100K+ Students */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t bd-line">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            <div className="card rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 border bd-line text-center hover:shadow-lg transition-all">
              <div className="mx-auto mb-2 sm:mb-3 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-soft t-brand">
                <Building2 className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <p className="font-display t-ink text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">256+</p>
              <p className="font-display t-gold text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">Colleges Trained</p>
              <p className="t-muted text-[11px] sm:text-xs mt-1 leading-snug">Partnered institutions across Tamil Nadu</p>
            </div>

            <div className="card rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 border bd-line text-center hover:shadow-lg transition-all">
              <div className="mx-auto mb-2 sm:mb-3 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-goldsoft t-gold">
                <Users className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <p className="font-display t-ink text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">100K+</p>
              <p className="font-display t-gold text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">Students Trained</p>
              <p className="t-muted text-[11px] sm:text-xs mt-1 leading-snug">1 Lakh+ candidates enabled for job-ready placement</p>
            </div>

            <div className="card rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 border bd-line text-center hover:shadow-lg transition-all">
              <div className="mx-auto mb-2 sm:mb-3 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-soft t-brand">
                <Award className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <p className="font-display t-ink text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">14+ Years</p>
              <p className="font-display t-gold text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">Academic & Training</p>
              <p className="t-muted text-[11px] sm:text-xs mt-1 leading-snug">Leadership by Mr. M. Veera Balu</p>
            </div>

            <div className="card rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 md:p-6 border bd-line text-center hover:shadow-lg transition-all">
              <div className="mx-auto mb-2 sm:mb-3 flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-goldsoft t-gold">
                <GraduationCap className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <p className="font-display t-ink text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">7 Tracks</p>
              <p className="font-display t-gold text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">Specialized Tracks</p>
              <p className="t-muted text-[11px] sm:text-xs mt-1 leading-snug">Tech, Govt Exams &amp; Employability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-soft py-20 scroll-mt-10 sm:scroll-mt-12 md:scroll-mt-14">
        <div className="mx-auto max-w-6xl px-5">
          <Heading title="What we do" text="Five service lines, one aim: people who can do the work on day one." />

          {/* Mobile View: All cards share the exact same structured card layout */}
          <div className="mt-8 flex flex-col gap-4 sm:hidden">
            {SERVICES.map((s, i) => (
              <article key={s.t} className="card overflow-hidden rounded-3xl border bd-line flex flex-col shadow-sm">
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <Img src={s.img} alt={s.t} className="h-full w-full object-cover" />
                  <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-surface/90 shadow-md backdrop-blur t-brand border bd-line">
                    <Icon i={i} />
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display t-ink text-xl font-bold leading-snug">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{s.d}</p>
                  {s.pts && s.pts.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t bd-line">
                      {s.pts.map((p) => (
                        <li key={p} className="rounded-lg bg-soft px-2.5 py-1 text-[11px] font-medium t-ink">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}

            {/* Mobile CTA tile */}
            <article className="flex flex-col justify-between rounded-3xl p-6 shadow-md" style={{ background: "var(--brand)", color: "var(--brand-ink)" }}>
              <div>
                <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                  <Icon i={1} />
                </span>
                <h3 className="font-display text-xl font-bold leading-tight">Not sure which service fits?</h3>
                <p className="mt-2 text-sm opacity-90 leading-relaxed">
                  Share a few details and our team will recommend the right programme for your students, staff or institution.
                </p>
              </div>
              <button
                onClick={() => apply()}
                className="mt-5 w-full rounded-xl py-3 text-sm font-semibold bg-white text-slate-900 shadow-md hover:bg-slate-100 transition-colors"
              >
                Talk to us
              </button>
            </article>
          </div>

          {/* Desktop/Tablet View: Bento Grid */}
          <div className="mt-10 hidden sm:grid auto-rows-[minmax(15rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* 1: large image tile */}
            <article className="relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[2rem] sm:col-span-2 lg:row-span-2">
              <Img src={SERVICES[0].img} alt="" className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(8,14,32,.92) 30%, rgba(8,14,32,.15))" }} />
              <div className="relative p-7 text-white">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur"><Icon i={0} /></span>
                <h3 className="font-display text-2xl font-bold">{SERVICES[0].t}</h3>
                <p className="mt-2 max-w-md text-sm text-slate-200">{SERVICES[0].d}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{SERVICES[0].pts.map((p) => <li key={p} className="rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">{p}</li>)}</ul>
              </div>
            </article>

            {/* 2: wide split tile */}
            <article className="card flex overflow-hidden rounded-[2rem] sm:col-span-2">
              <div className="flex flex-1 flex-col p-6">
                <span className="bg-goldsoft t-gold mb-3 flex h-11 w-11 items-center justify-center rounded-xl"><Icon i={1} /></span>
                <h3 className="font-display t-ink text-lg font-bold leading-snug">{SERVICES[1].t}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed">{SERVICES[1].d}</p>
              </div>
              <Img src={SERVICES[1].img} alt="" className="hidden w-2/5 shrink-0 sm:block" />
            </article>

            {/* 3 + 4: small tiles */}
            <article className="card flex flex-col rounded-[2rem] p-6">
              <span className="bg-soft t-brand mb-3 flex h-11 w-11 items-center justify-center rounded-xl"><Icon i={2} /></span>
              <h3 className="font-display t-ink text-lg font-bold leading-snug">{SERVICES[2].t}</h3>
              <p className="mt-2 text-sm leading-relaxed">{SERVICES[2].d}</p>
            </article>
            <article className="bg-goldsoft bd-line flex flex-col rounded-[2rem] border p-6">
              <span className="card t-gold mb-3 flex h-11 w-11 items-center justify-center rounded-xl"><Icon i={3} /></span>
              <h3 className="font-display t-ink text-lg font-bold leading-snug">{SERVICES[3].t}</h3>
              <p className="mt-2 text-sm leading-relaxed">{SERVICES[3].d}</p>
            </article>

            {/* 5: wide image tile */}
            <article className="relative flex flex-col justify-end overflow-hidden rounded-[2rem] sm:col-span-2">
              <Img src={SERVICES[4].img} alt="" className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(8,14,32,.9) 40%, rgba(8,14,32,.2))" }} />
              <div className="relative p-7 text-white">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><Icon i={4} /></span>
                <h3 className="font-display text-xl font-bold">{SERVICES[4].t}</h3>
                <p className="mt-2 max-w-sm text-sm text-slate-200">{SERVICES[4].d}</p>
              </div>
            </article>

            {/* 6: CTA tile */}
            <article className="flex flex-col justify-between rounded-[2rem] p-7 sm:col-span-2" style={{ background: "var(--brand)", color: "var(--brand-ink)" }}>
              <div>
                <h3 className="font-display text-2xl font-bold leading-tight">Not sure which service fits?</h3>
                <p className="mt-2 max-w-md text-sm opacity-90">Share a few details and our team will recommend the right programme for your students, staff or institution.</p>
              </div>
              <button onClick={() => apply()} className="mt-6 self-start rounded-2xl px-6 py-3 text-sm font-semibold" style={{ background: "var(--brand-ink)", color: "var(--brand)" }}>Talk to us</button>
            </article>
          </div>
        </div>
      </section>

      {/* Campus & Training Gallery */}
      <section aria-label="Training Gallery" className="mx-auto max-w-6xl px-5 pt-20 pb-4">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="bg-goldsoft t-gold inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              On-Campus Moments
            </p>
            <h2 className="font-display t-ink mt-2 text-3xl font-extrabold sm:text-4xl">
              Training Gallery
            </h2>
          </div>
          <p className="t-muted hidden max-w-md text-sm sm:block">
            Glimpses from our practical computer labs, classroom workshops, university seminars, and campus placement drives across Tamil Nadu.
          </p>
        </div>

        <AccordionGallery
          items={GALLERY_ITEMS}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#ffffff"
          overlayColor="#060010"
          textColor="#ffffff"
          grayscale={false}
          showLabels={false}
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={460}
          gap={10}
          radius={16}
          orientation="horizontal"
        />
      </section>

      {/* Programmes */}
      <section id="programs" className="mx-auto max-w-6xl px-5 py-20 scroll-mt-10 sm:scroll-mt-12 md:scroll-mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="bg-goldsoft t-gold inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">Career Training Tracks</p>
            <h2 className="font-display t-ink mt-2 text-3xl font-extrabold sm:text-4xl">Programmes students can join</h2>
          </div>
          <p className="t-muted max-w-md text-sm">
            Seven specialized training streams designed for university, college and vocational students to build immediate day-one job and exam readiness.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <ProgramCard
              key={p.id}
              program={p}
              onViewDetail={openProgramDetail}
              onApply={apply}
            />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-soft py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Heading title="How it works" center />
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="card relative rounded-3xl p-6">
                <span className="font-display bg-goldsoft t-gold flex h-10 w-10 items-center justify-center rounded-xl text-lg font-extrabold">{i + 1}</span>
                <h3 className="font-display t-ink mt-4 text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className="mx-auto max-w-6xl px-5 py-20 scroll-mt-10 sm:scroll-mt-12 md:scroll-mt-14">
        <Heading title="Our journey" text="Four years of delivering Naan Mudhalvan projects, from university logistics courses to arts and engineering programmes with industry partners." />
        <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
          <div className="bd-line absolute left-0 right-0 top-6 hidden border-t md:block" />
          {MILESTONES.map((m) => (
            <li key={m.y} className="relative">
              <span className="font-display relative z-10 flex h-12 min-w-[4.5rem] items-center justify-center rounded-2xl px-3 text-lg font-bold shadow-lg" style={{ background: "var(--brand)", color: "var(--brand-ink)", width: "fit-content" }}>{m.y}</span>
              <div className="card mt-4 rounded-2xl p-5">
                <p className="t-gold text-sm font-semibold">Naan Mudhalvan projects</p>
                <ul className="mt-2 space-y-1 text-sm">{m.p.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Values */}
      <section className="bg-soft py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Heading title="What we stand for" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([t, d]) => (
              <div key={t} className="card rounded-2xl p-6">
                <h3 className="font-display t-ink text-lg font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">
          <Img src={IMG.cta} alt="Students learning" className="absolute inset-0 h-full w-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(10,16,32,0.95) 0%, rgba(10,16,32,0.85) 50%, rgba(20,30,60,0.78) 100%)",
            }}
          />

          {/* Ambient glow effects */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl" />

          <div className="relative z-10 p-8 sm:p-12 md:p-16 text-white text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold backdrop-blur text-amber-300 border border-white/20">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Tamil Nadu State Skilling Initiative
            </span>

            <h2 className="font-display mt-5 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl tracking-tight text-white">
              Ready to build skills that top employers look for?
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-200">
              Whether you are a student preparing for upcoming campus placement drives or an educational institution planning semester-wide skill batches, VED Agency delivers certified, practical training that delivers real employment outcomes.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => apply()}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-8 py-3.5 font-bold text-slate-900 shadow-xl hover:bg-slate-100 hover:scale-105 transition-all duration-200"
              >
                Apply for a programme
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur hover:bg-white/20 transition-all"
              >
                Connect with our Founder
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-white/15 text-xs text-slate-300">
              <span className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span> Government Scheme Delivery
              </span>
              <span className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span> Industry Certified Trainers
              </span>
              <span className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span> 100% Practical Labs & Projects
              </span>
            </div>
          </div>
        </div>
      </section>
        </>
      )}

      {/* Footer */}
      <footer id="contact" className="bd-line border-t relative overflow-hidden pt-16 pb-10 scroll-mt-10 sm:scroll-mt-12 md:scroll-mt-14 transition-colors duration-300">
        {/* Background Image for Overall Footer (Light Mode) */}
        <div
          className={`pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-300 ${dark ? "opacity-0" : "opacity-100"}`}
          style={{ backgroundImage: `url(${footerBg})` }}
        />
        {/* Background Image for Overall Footer (Dark Mode) */}
        <div
          className={`pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-300 ${dark ? "opacity-100" : "opacity-0"}`}
          style={{ backgroundImage: `url(${footerBgDark})` }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 pt-2">
            
            {/* Col 1: VED Agency Brand Info */}
            <div className="space-y-4">
              <Logo dark={dark} className="h-28 sm:h-32 md:h-36 w-auto object-contain" />
              <p className="t-muted text-xs leading-relaxed">
                Empowering students, colleges, and university partners across Tamil Nadu with market-driven technical, industrial, and soft-skills training.
              </p>
            </div>

            {/* Col 2: Navigation Links */}
            <div>
              <p className="font-display t-ink text-sm font-bold uppercase tracking-wider mb-4 border-b bd-line pb-2 flex items-center justify-between">
                <span>Quick Navigation</span>
                <span className="text-[10px] t-gold font-mono">01</span>
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#top"
                    onClick={() => {
                      if (activeProgramId) setActiveProgramId(null);
                      scrollToSection("top");
                    }}
                    className="t-muted hover:t-brand transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500/70 shrink-0" /> Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={() => {
                      if (activeProgramId) setActiveProgramId(null);
                      scrollToSection("about");
                    }}
                    className="t-muted hover:t-brand transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500/70 shrink-0" /> About VED Agency
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={() => {
                      if (activeProgramId) setActiveProgramId(null);
                      scrollToSection("services");
                    }}
                    className="t-muted hover:t-brand transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500/70 shrink-0" /> Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    onClick={() => {
                      if (activeProgramId) setActiveProgramId(null);
                      scrollToSection("programs");
                    }}
                    className="t-muted hover:t-brand transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500/70 shrink-0" /> Training Programmes
                  </a>
                </li>
                <li>
                  <a
                    href="#journey"
                    onClick={() => {
                      if (activeProgramId) setActiveProgramId(null);
                      scrollToSection("journey");
                    }}
                    className="t-muted hover:t-brand transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500/70 shrink-0" /> Four-Year Journey
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={() => scrollToSection("contact")}
                    className="t-muted hover:t-brand transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-500/70 shrink-0" /> Contact & Leadership
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: All 6 Specialized Programmes */}
            <div>
              <p className="font-display t-ink text-sm font-bold uppercase tracking-wider mb-4 border-b bd-line pb-2 flex items-center justify-between">
                <span>Programmes (7 Tracks)</span>
                <span className="text-[10px] t-gold font-mono">02</span>
              </p>
              <ul className="space-y-2 text-sm">
                {PROGRAMS.map((p) => (
                  <li key={p.id}>
                    <button
                      onClick={() => openProgramDetail(p.id)}
                      className="t-muted hover:t-brand text-left transition-colors flex items-center gap-2 group w-full"
                    >
                      <span className="font-display text-[10px] font-bold t-brand bg-soft px-1.5 py-0.5 rounded border bd-line group-hover:border-brand/40 group-hover:bg-brand group-hover:text-white transition-all">
                        {p.num}
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform font-medium">
                        {p.t}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <p className="font-display t-ink text-sm font-bold uppercase tracking-wider mb-4 border-b bd-line pb-2 flex items-center justify-between">
                <span>Contact</span>
                <span className="text-[10px] t-gold font-mono">03</span>
              </p>
              <div className="text-xs t-muted space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span className="leading-snug">Virudhunagar, Tamil Nadu</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand shrink-0" />
                  <a href="tel:+917010764587" className="hover:t-brand transition-colors">+91 70107 64587</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-brand shrink-0" />
                  <a href="mailto:veera.ved444@gmail.com" className="hover:t-brand transition-colors break-all">veera.ved444@gmail.com</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <LinkedInIcon className="w-4 h-4 text-brand shrink-0" />
                  <a
                    href="https://www.linkedin.com/in/ved-agency-336072455/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:t-brand transition-colors font-medium"
                  >
                    LinkedIn – VED Agency
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright, Location Seal & Back to Top */}
          <div className="mt-12 pt-6 border-t bd-line flex flex-wrap items-center justify-between gap-4 text-xs t-muted">
            <div className="space-y-3">
              <p>
                © {new Date().getFullYear()} <b className="t-ink">VED Agency – Skill Development</b>. Founder: <b className="t-ink">Mr. M. Veera Balu, B.Tech.</b> All rights reserved.
              </p>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1.5 hover:t-brand transition-colors font-semibold py-1 px-2.5 rounded-lg bg-soft border bd-line"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-center sm:text-right flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Headquartered in Virudhunagar, Tamil Nadu • Serving institutions across South India.</span>
            </p>
          </div>

        </div>
      </footer>

      <ApplyModal open={open} onClose={() => setOpen(false)} defaultProgram={program} />
    </div>
  );
}
