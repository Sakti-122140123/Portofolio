// bagian yang dipakai bersama oleh DeckQa, DeckWebdev, dan DeckJp
import { useEffect } from "react";
import { ArrowLeft, ExternalLink, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons/SocialIcons";
import ThemeToggle from "../common/ThemeToggle";
import profile from "../../data/profile";

// deck jp tidak ditampilkan di tombol mana pun, hanya bisa dibuka lewat /deck-jp
const decks = [
  { id: "qa", label: "QA Deck", short: "QA", file: "Quality Assurance Portfolio" },
  { id: "webdev", label: "Web Dev Deck", short: "Web", file: "Web Developer Portfolio" },
  { id: "jp", label: "Junior Programmer Deck", short: "JP", file: "Junior Programmer Portfolio" },
];

const toolbarLink =
  "inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 text-xs text-text-secondary hover:text-accent hover:bg-bg rounded-lg border border-border transition-colors font-medium shrink-0";

export function DeckToolbar({ deck }) {
  const current = decks.find((item) => item.id === deck);

  // judul halaman menjadi nama file saat disimpan sebagai PDF
  useEffect(() => {
    document.title = `${profile.name} - ${current.file}`;
  }, [current]);

  return (
    <div className="print-hide fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-border shadow-xs">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <a
            href="/"
            className="text-base sm:text-lg font-black text-text tracking-tight hover:text-accent transition-colors shrink-0"
            aria-label="Back to home"
          >
            SMI<span className="text-accent">.</span>
          </a>
          <span className="h-4 w-px bg-border shrink-0" />
          <span className="px-2 py-0.5 text-[11px] font-bold bg-accent-lighter text-accent rounded-md truncate">
            <span className="hidden sm:inline">{current.label}</span>
            <span className="sm:hidden">{current.short}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a href="/" className={toolbarLink} aria-label="Home">
            <ArrowLeft size={13} />
            <span className="hidden md:inline">Home</span>
          </a>
          {decks.filter((item) => item !== current && item.id !== "jp").map((item) => (
            <a key={item.id} href={`/deck-${item.id}`} className={toolbarLink} aria-label={item.label}>
              <span className="hidden md:inline">{item.label}</span>
              <span className="md:hidden">{item.short}</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 bg-accent text-white text-xs font-semibold rounded-lg hover:bg-accent-hover transition-colors cursor-pointer shadow-xs active:scale-95 shrink-0"
            title="Export as landscape A4 PDF"
          >
            <FileDown size={14} />
            <span className="hidden sm:inline">Export PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

export function Slide({ children }) {
  return (
    <div className="deck-slide bg-surface px-6 py-5 sm:px-10 sm:py-7 lg:px-12 lg:py-6.5 flex flex-col justify-between">
      {children}
    </div>
  );
}

export function SlideFooter({ title, slideNumber, totalSlides }) {
  return (
    <div className="mt-auto pt-2.5 sm:pt-3 print:pt-2 border-t border-border flex items-center justify-between text-[10px] sm:text-[11px] text-text-muted print:text-[8.5px] shrink-0">
      <span className="font-medium text-text-secondary">
        {profile.name} — {title}
      </span>
      <span className="font-semibold text-accent">
        {slideNumber} / {totalSlides}
      </span>
    </div>
  );
}

// tautan di sampul, tetap bisa diklik di PDF
export function ContactLinks() {
  const links = [
    { href: `mailto:${profile.links.email}`, label: profile.links.email, Icon: Mail },
    { href: profile.links.linkedin, label: "linkedin.com/in/saktimujahid", Icon: LinkedinIcon },
    { href: profile.links.portfolio, label: "sakti-mujahid.vercel.app", Icon: ExternalLink },
  ];
  return (
    <div className="flex flex-wrap justify-center lg:justify-start print:justify-start gap-x-5 gap-y-1.5 text-xs text-text-muted print:text-[10px]">
      {links.map((link) => (
        <a key={link.href} href={link.href} className="flex items-center gap-1.5 font-medium hover:text-accent">
          <link.Icon size={13} className="text-accent shrink-0" /> {link.label}
        </a>
      ))}
    </div>
  );
}

export function SlideHeader({ label, title, subtitle }) {
  return (
    <div className="mb-2 sm:mb-3 print:mb-2 shrink-0">
      <div className="flex items-center gap-2 mb-1 print:mb-0.5">
        <span className="h-2 w-2 rounded-full bg-accent inline-block" />
        <p className="text-accent text-[11px] sm:text-xs font-bold uppercase tracking-widest print:text-[9.5px]">
          {label}
        </p>
      </div>
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-text leading-tight print:text-[21px]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs sm:text-sm text-text-muted mt-1 print:text-[10px] print:mt-0.5 max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function ContactCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 print:grid-cols-4 gap-3 print:gap-2.5 mb-5 print:mb-3.5 text-left">
      <a
        href={`mailto:${profile.links.email}`}
        className="p-3 bg-bg rounded-xl border border-border hover:border-accent transition-colors block print:p-2.5"
      >
        <div className="w-7 h-7 rounded-lg bg-accent-lighter flex items-center justify-center mb-1.5">
          <Mail size={14} className="text-accent" />
        </div>
        <p className="text-[10px] text-text-muted uppercase font-medium">Email</p>
        <p className="text-xs font-bold text-text break-all mt-0.5 print:text-[10px] print:tracking-tight">{profile.links.email}</p>
      </a>

      <a
        href={profile.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-bg rounded-xl border border-border hover:border-accent transition-colors block print:p-2.5"
      >
        <div className="w-7 h-7 rounded-lg bg-accent-lighter flex items-center justify-center mb-1.5">
          <LinkedinIcon size={14} className="text-accent" />
        </div>
        <p className="text-[10px] text-text-muted uppercase font-medium">LinkedIn</p>
        <p className="text-xs font-bold text-text truncate mt-0.5">/in/saktimujahid</p>
      </a>

      <a
        href={profile.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-bg rounded-xl border border-border hover:border-accent transition-colors block print:p-2.5"
      >
        <div className="w-7 h-7 rounded-lg bg-accent-lighter flex items-center justify-center mb-1.5">
          <GithubIcon size={14} className="text-accent" />
        </div>
        <p className="text-[10px] text-text-muted uppercase font-medium">GitHub</p>
        <p className="text-xs font-bold text-text truncate mt-0.5">Sakti-122140123</p>
      </a>

      <a
        href={profile.links.portfolio}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-bg rounded-xl border border-border hover:border-accent transition-colors block print:p-2.5"
      >
        <div className="w-7 h-7 rounded-lg bg-accent-lighter flex items-center justify-center mb-1.5">
          <ExternalLink size={14} className="text-accent" />
        </div>
        <p className="text-[10px] text-text-muted uppercase font-medium">Portfolio</p>
        <p className="text-xs font-bold text-text truncate mt-0.5">sakti-mujahid.vercel.app</p>
      </a>
    </div>
  );
}
