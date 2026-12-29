import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Database,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  Server,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { ContactCards, ContactLinks, DeckToolbar, Slide, SlideFooter, SlideHeader } from "./DeckParts";
import { toViewLink } from "../../lib/certificates";
import profile from "../../data/profile";
import projects from "../../data/projects";
import { certificates } from "../../data/certificates";
import experience from "../../data/experience";
import deckData from "../../data/deckWebdevData";

const icons = { ClipboardCheck, Code2, Database, GitBranch, Server, ShieldCheck, Wrench };

// sertifikat yang relevan untuk deck web developer
const webdevCertIds = [
  "Belajar Back-End Pemula dengan JavaScript",
  "Belajar Dasar Structured Query Language (SQL)",
  "Belajar Prinsip Pemrograman SOLID",
  "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
  "Asisten Praktikum Dasar Rekayasa Perangkat Lunak, ITERA (Semester Genap 2024/2025)",
];
const webdevExperienceIds = ["maganghub-human-initiative", "website-fakultas", "kominfo-internship"];

const find = (id) => projects.find((project) => project.id === id);
const TOTAL = 6 + deckData.featured.length + deckData.pairs.length + 1;
const Footer = ({ n }) => <SlideFooter title="Web Developer Portfolio" slideNumber={n} totalSlides={TOTAL} />;

const card = "bg-bg rounded-xl border border-border";
const cardTitle = "text-xs font-bold text-text uppercase tracking-wider mb-1.5 print:text-[10px] flex items-center gap-1.5";

function CardIcon({ name }) {
  const Icon = icons[name];
  return (
    <div className="w-8 h-8 rounded-lg bg-accent-lighter flex items-center justify-center shrink-0 print:w-6 print:h-6">
      <Icon size={16} className="text-accent" strokeWidth={2} />
    </div>
  );
}

function Stack({ items }) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((item) => (
        <span key={item} className="px-2 py-0.5 text-[10px] font-medium text-accent bg-accent-lighter rounded print:text-[8.5px]">
          {item}
        </span>
      ))}
    </div>
  );
}

function Points({ items }) {
  return (
    <ul className="space-y-1.5 print:space-y-1">
      {items.map((item) => (
        <li key={item} className="text-xs text-text-secondary flex items-start gap-1.5 print:text-[9.5px] print:leading-snug">
          <CheckCircle2 size={12} className="text-accent mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const SiteLink = ({ href }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-[11px] font-semibold text-accent hover:underline print:text-[9px]">
    {new URL(href).hostname}
  </a>
);

export default function DeckWebdev() {
  const webdevCerts = certificates.filter((c) => webdevCertIds.includes(c.name));
  const webdevExperience = experience.filter((e) => webdevExperienceIds.includes(e.id));

  return (
    <>
      <DeckToolbar deck="webdev" />

      <div className="deck-container pt-16 print-pt-0">
        {/* SLIDE 1: Sampul */}
        <Slide>
          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-8 lg:gap-10 print:gap-8 items-center">
              <div className="lg:col-span-4 print:col-span-4 flex flex-col items-center lg:items-start print:items-start">
                <div className="w-44 h-56 sm:w-52 sm:h-64 print:w-44 print:h-56 rounded-2xl overflow-hidden border-2 border-border shadow-md print:shadow-none bg-slate-100">
                  <img src="/foto/profile.jpg" alt={profile.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className={`mt-3 px-3 py-1.5 ${card} text-center print:text-left w-44 sm:w-52 print:w-44`}>
                  <p className="text-[10.5px] font-semibold text-accent print:text-[9.5px]">Open to Web Developer Roles</p>
                  <p className="text-[9.5px] text-text-muted print:text-[8.5px]">Jakarta, Indonesia · Remote Available</p>
                </div>
              </div>

              <div className="lg:col-span-8 print:col-span-8 text-center lg:text-left print:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-lighter border border-accent/20 mb-3 print:mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-accent text-[11px] font-bold uppercase tracking-wider print:text-[10px]">
                    Web Developer Portfolio · 2026
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text tracking-tight mb-2 print:text-[34px] print:leading-tight">
                  {profile.name}
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-accent font-semibold mb-2 print:text-[16px]">{deckData.headline}</p>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4 print:text-[11.5px] print:mb-3 max-w-2xl text-justify">
                  {deckData.tagline}
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start print:justify-start gap-1.5 sm:gap-2 mb-4 print:mb-3">
                  {deckData.coverBadges.map((badge) => (
                    <span key={badge} className={`px-2.5 py-1 text-xs font-semibold text-text-secondary ${card} print:px-2 print:py-0.5 print:text-[10px]`}>
                      {badge}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-4 print:mb-3 max-w-xl text-left">
                  {deckData.facts.map((fact) => (
                    <div key={fact.label} className={`p-2.5 ${card} print:p-2`}>
                      <p className="text-[10px] text-text-muted font-medium uppercase print:text-[8.5px]">{fact.label}</p>
                      <p className="text-xs font-bold text-text mt-0.5 print:text-[10.5px]">{fact.value}</p>
                      <p className="text-[10px] text-accent print:text-[9px]">{fact.detail}</p>
                    </div>
                  ))}
                </div>
                <ContactLinks />
              </div>
            </div>
          </div>
          <Footer n={1} />
        </Slide>

        {/* SLIDE 2: Ringkasan */}
        <Slide>
          <SlideHeader
            label="Overview"
            title="Professional Summary & Impact"
            subtitle="Platforms running in production for an organization, a campus, and local government."
          />
          <div className="flex-1 flex flex-col justify-center gap-3 print:gap-2 my-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-3 sm:gap-4 print:gap-2.5">
              {deckData.metrics.map((m) => (
                <div key={m.label} className={`deck-metric-card p-3.5 sm:p-4 ${card} print:p-2.5`}>
                  <p className="text-xl sm:text-2xl font-black text-accent tracking-tight print:text-[19px]">{m.value}</p>
                  <p className="text-xs sm:text-sm font-bold text-text leading-snug print:text-[11px]">{m.label}</p>
                  <p className="text-[11px] text-accent font-medium mt-0.5 print:text-[9.5px]">{m.context}</p>
                  <p className="text-[10px] text-text-muted mt-1 print:text-[8.5px] leading-tight">{m.detail}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-3.5 sm:gap-4 print:gap-2.5 items-stretch">
              <div className={`lg:col-span-7 print:col-span-7 p-4 ${card} flex flex-col justify-between print:p-2.5`}>
                <p className={cardTitle}><FileText size={14} className="text-accent" /> Profile</p>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed text-justify print:text-[10px] print:leading-normal mb-2.5">
                  {deckData.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted print:gap-1.5 print:text-[9px] pt-2 border-t border-border-light">
                  <span className="font-semibold text-text">Target Roles:</span>
                  {deckData.targetRoles.map((role) => (
                    <span key={role} className="px-2 py-0.5 bg-surface rounded border border-border">{role}</span>
                  ))}
                </div>
              </div>
              <div className={`lg:col-span-5 print:col-span-5 p-4 ${card} print:p-2.5`}>
                <p className={cardTitle}><ShieldCheck size={14} className="text-accent" /> How I Work</p>
                <div className="space-y-2 text-xs print:text-[9.5px]">
                  {deckData.principles.map((item) => (
                    <div key={item.label} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-accent mt-0.5 shrink-0" />
                      <p className="text-text-secondary leading-snug">
                        <strong className="text-text">{item.label}:</strong> {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={`p-2.5 ${card} flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted print:p-2 print:text-[9px]`}>
              <div className="flex items-center gap-2">
                <GraduationCap size={15} className="text-accent" />
                <span className="font-semibold text-text">{profile.university}</span>
                <span>{profile.major}</span>
              </div>
              <span className="px-2.5 py-0.5 bg-accent-lighter text-accent font-bold rounded-md">GPA 3.56 / 4.00</span>
            </div>
          </div>
          <Footer n={2} />
        </Slide>

        {/* SLIDE 3: Kecocokan peran */}
        <Slide>
          <SlideHeader label="Role Fit" title="Why I Fit a Web Developer Role" subtitle={deckData.roleFit.intro} />
          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3 gap-3.5 sm:gap-4 print:gap-2.5">
              {deckData.roleFit.points.map((point) => (
                <div key={point.requirement} className={`p-4 sm:p-4.5 ${card} flex flex-col justify-between print:p-3`}>
                  <div>
                    <div className="flex items-center gap-2.5 mb-2 print:mb-1.5">
                      <CardIcon name={point.icon} />
                      <h3 className="text-xs sm:text-sm font-bold text-text leading-snug print:text-[11px]">{point.requirement}</h3>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed text-justify print:text-[10px]">{point.experience}</p>
                  </div>
                  <p className="mt-2.5 pt-2 border-t border-border-light text-[10px] text-accent font-semibold print:text-[8.5px]">{point.proof}</p>
                </div>
              ))}
            </div>
          </div>
          <Footer n={3} />
        </Slide>

        {/* SLIDE 4: Keahlian */}
        <Slide>
          <SlideHeader label="Skills" title="Tech Stack & Workflow" subtitle="What I use to take a feature from database to release." />
          <div className="flex-1 flex flex-col justify-center gap-3.5 sm:gap-4 print:gap-2.5 my-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-3.5 sm:gap-4 print:gap-2.5">
              {deckData.skillGroups.map((group) => (
                <div key={group.category} className={`p-4 sm:p-4.5 ${card} print:p-3`}>
                  <div className="flex items-center gap-2.5 mb-3 print:mb-2 pb-2.5 border-b border-border-light">
                    <CardIcon name={group.icon} />
                    <h3 className="text-xs sm:text-sm font-bold text-text print:text-[11.5px]">{group.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5 print:gap-1">
                    {group.items.map((item) => (
                      <span key={item} className="px-2.5 py-1 text-[11px] font-medium text-text-secondary bg-surface rounded-lg border border-border-light print:px-2 print:py-0.5 print:text-[9.5px]">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className={`p-3 sm:p-3.5 ${card} print:p-2.5`}>
              <p className={cardTitle}><Layers size={13} className="text-accent" /> Development Workflow</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-2 text-center text-xs print:text-[9px]">
                {deckData.workflow.map((item) => (
                  <div key={item.step} className="p-2 bg-surface rounded-lg border border-border-light">
                    <p className="font-bold text-accent">{item.step}</p>
                    <p className="text-[10px] text-text-muted mt-0.5 print:text-[8px]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Footer n={4} />
        </Slide>

        {/* Proyek utama, satu slide per proyek */}
        {deckData.featured.map(find).map((project, i) => (
          <Slide key={project.id}>
            <SlideHeader label="Featured Project" title={project.name} subtitle={project.shortDescription} />
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-5 print:gap-4 items-center my-auto">
              <div className="lg:col-span-7 print:col-span-7 flex flex-col gap-2.5">
                <img src={project.image} alt={`${project.name} screenshot`} className="w-full aspect-[16/9] object-cover object-top rounded-xl border border-border" />
                <div className={`p-2.5 sm:p-3 ${card} flex flex-wrap items-center justify-between gap-2`}>
                  <Stack items={project.techStack} />
                  <SiteLink href={project.link} />
                </div>
              </div>
              <div className="lg:col-span-5 print:col-span-5 flex flex-col gap-2.5">
                <div className={`p-3.5 ${card} print:p-3`}>
                  <p className={cardTitle}>{project.role}</p>
                  <p className="text-xs text-text-secondary leading-relaxed text-justify print:text-[9.5px]">{project.description}</p>
                </div>
                <div className={`p-3.5 ${card} print:p-3`}>
                  <p className={cardTitle}>What I Did</p>
                  <Points items={project.keyContribution} />
                </div>
              </div>
            </div>
            <Footer n={5 + i} />
          </Slide>
        ))}

        {/* Dua proyek per slide */}
        {deckData.pairs.map((pair, i) => (
          <Slide key={pair.title}>
            <SlideHeader label="Projects" title={pair.title} subtitle={pair.subtitle} />
            <div className="flex-1 flex flex-col justify-center my-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-3 sm:gap-4 print:gap-2.5">
                {pair.ids.map(find).map((project) => (
                  <div key={project.id} className={`p-4 ${card} flex flex-col justify-between print:p-3`}>
                    <div>
                      <img src={project.image} alt={`${project.name} screenshot`} className="w-full aspect-[16/6] object-cover object-top rounded-lg border border-border" />
                      <div className="flex items-baseline justify-between gap-2 mt-3 print:mt-2">
                        <h3 className="text-base sm:text-lg font-bold text-text print:text-sm">{project.name}</h3>
                        <SiteLink href={project.link} />
                      </div>
                      <p className="text-[11px] font-semibold text-text-muted mb-2 print:text-[9px] print:mb-1.5">{project.role}</p>
                      <p className="text-xs text-text-secondary leading-relaxed mb-2.5 text-justify print:text-[9.5px] print:mb-2">{project.devRelevance}</p>
                      <Points items={project.keyContribution.slice(0, 3)} />
                    </div>
                    <div className="pt-2.5 mt-2.5 border-t border-border-light"><Stack items={project.techStack} /></div>
                  </div>
                ))}
              </div>
            </div>
            <Footer n={5 + deckData.featured.length + i} />
          </Slide>
        ))}

        {/* Proyek lain, ringkas */}
        <Slide>
          <SlideHeader label="Projects" title="AI, Computer Vision & Data" subtitle="Team and individual projects beyond web systems." />
          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-3 sm:gap-4 print:gap-2.5">
              {deckData.more.map(find).map((project) => (
                <div key={project.id} className={`p-4 ${card} flex flex-col justify-between print:p-3`}>
                  <div>
                    <h3 className="text-sm font-bold text-text print:text-[11.5px]">{project.name}</h3>
                    <p className="text-[11px] font-semibold text-accent mb-1.5 print:text-[9px]">{project.role}</p>
                    <p className="text-xs text-text-secondary leading-relaxed text-justify print:text-[9.5px]">{project.shortDescription}</p>
                  </div>
                  <div className="pt-2 mt-2.5 border-t border-border-light"><Stack items={project.techStack} /></div>
                </div>
              ))}
            </div>
          </div>
          <Footer n={TOTAL - 2} />
        </Slide>

        {/* Pengalaman dan sertifikat */}
        <Slide>
          <SlideHeader label="Background" title="Experience & Certifications" subtitle="Development roles, backed by software engineering credentials." />
          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-3 sm:gap-4 print:gap-2.5">
              <div>
                <h3 className={cardTitle}><Award size={14} className="text-accent" /> Development Roles</h3>
                <div className="space-y-2.5 print:space-y-1.5">
                  {webdevExperience.map((exp) => (
                    <div key={exp.id} className={`p-3 ${card} print:p-2`}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs sm:text-sm font-bold text-text print:text-[11px] leading-tight">{exp.title}</p>
                        <span className="text-[10px] text-text-muted shrink-0 print:text-[8.5px]">{exp.period}</span>
                      </div>
                      <p className="text-[11px] font-semibold text-accent mt-0.5 print:text-[9px]">{exp.organization}</p>
                      <p className="text-[11px] text-text-secondary mt-1 leading-relaxed print:text-[9px]">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className={cardTitle}><ClipboardCheck size={14} className="text-accent" /> Certifications</h3>
                <div className="space-y-2.5 print:space-y-1.5">
                  {webdevCerts.map((cert) => (
                    <a key={cert.name} href={toViewLink(cert.path)} target="_blank" rel="noopener noreferrer" className={`p-3 ${card} hover:border-accent transition-colors block print:p-2`}>
                      <p className="text-xs font-bold text-text print:text-[10px] leading-tight">{cert.name}</p>
                      <p className="text-[11px] text-accent mt-0.5 print:text-[8.5px]">{cert.category}</p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <Footer n={TOTAL - 1} />
        </Slide>

        {/* Penutup */}
        <Slide>
          <div className="flex-1 flex flex-col justify-center items-center text-center my-auto">
            <div className="max-w-3xl w-full">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-text mb-3 print:text-[28px]">Let&apos;s Build Your Next Website</h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-6 max-w-xl mx-auto print:text-[11.5px] print:mb-4">{deckData.closingText}</p>
              <ContactCards />
              <p className={`p-3.5 ${card} text-xs text-text-secondary max-w-xl mx-auto print:p-2.5 print:text-[10px]`}>{deckData.valueProposition}</p>
            </div>
          </div>
          <Footer n={TOTAL} />
        </Slide>
      </div>
    </>
  );
}
