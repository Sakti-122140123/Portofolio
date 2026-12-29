// bagian slide yang sama persis di DeckQa dan DeckJp
import { ExternalLink, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons/SocialIcons";
import profile from "../../data/profile";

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
        <p className="text-xs font-bold text-text truncate mt-0.5">{profile.links.email}</p>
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
