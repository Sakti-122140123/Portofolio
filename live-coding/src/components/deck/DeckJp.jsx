import {
  FileDown,
  Mail,
  ExternalLink,
  ShieldCheck,
  GitBranch,
  ClipboardCheck,
  Wrench,
  FileText,
  Code2,
  CheckCircle2,
  GraduationCap,
  Award,
  Layers,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons/SocialIcons";
import ThemeToggle from "../common/ThemeToggle";
import profile from "../../data/profile";
import { certificates } from "../../data/skills";
import experience from "../../data/experience";
import deckData from "../../data/deckJpData";

const TOTAL_SLIDES = 8;

function Slide({ children, className = "" }) {
  return (
    <div
      className={`deck-slide bg-surface px-6 py-5 sm:px-10 sm:py-7 lg:px-12 lg:py-7 print:px-0 print:py-0 flex flex-col justify-between ${className}`}
    >
      {children}
    </div>
  );
}

function SlideHeader({ label, title, subtitle }) {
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

function SlideFooter({ slideNumber }) {
  return (
    <div className="mt-auto pt-2.5 sm:pt-3 print:pt-2 border-t border-border flex items-center justify-between text-[10px] sm:text-[11px] text-text-muted print:text-[8.5px] shrink-0">
      <span className="font-medium text-text-secondary">
        {profile.name} — Portofolio Junior Programmer · {deckData.agency}
      </span>
      <span className="font-semibold text-accent">
        {slideNumber} / {TOTAL_SLIDES}
      </span>
    </div>
  );
}

const jpCertIds = [
  "Belajar Back-End Pemula dengan JavaScript",
  "Belajar Dasar Pemrograman JavaScript",
  "Belajar Dasar Git dengan GitHub",
  "Belajar Prinsip Pemrograman SOLID",
  "Belajar Dasar Structured Query Language (SQL)",
  "Dasar Rekayasa Perangkat Lunak - Semester Genap, Teknik Informatika ITERA (2024/2025)",
];

const jpExperienceIds = ["website-fakultas", "kominfo-internship", "hmif"];

const skillIcons = { Code2, GitBranch, Wrench };

function toViewLink(path) {
  if (path.includes("drive.google.com")) {
    const fileId = path.match(/id=([^&]+)/)?.[1];
    if (fileId) {
      return `https://drive.google.com/file/d/${fileId}/view`;
    }
  }
  return path;
}

// Frame tangkapan layar bergaya jendela peramban
function BrowserFrame({ src, alt, domain, badge, ratio = "aspect-[16/9]" }) {
  return (
    <div className="rounded-xl overflow-hidden border border-border shadow-xs bg-bg">
      <div className="px-3 py-1.5 bg-surface border-b border-border flex items-center justify-between text-xs text-text-muted">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shrink-0" />
          <span className="ml-2 text-[11px] text-text-secondary truncate print:text-[9px]">
            {domain}
          </span>
        </div>
        {badge && (
          <span className="px-2 py-0.5 rounded text-[10px] bg-accent-lighter text-accent font-semibold shrink-0 print:text-[8px]">
            {badge}
          </span>
        )}
      </div>
      <div className={`w-full ${ratio} overflow-hidden bg-slate-900`}>
        <img src={src} alt={alt} className="w-full h-full object-cover object-top" />
      </div>
    </div>
  );
}

export default function DeckJp() {
  const handlePrint = () => window.print();
  const jpCerts = certificates.filter((c) => jpCertIds.includes(c.name));
  const jpExperience = experience.filter((e) => jpExperienceIds.includes(e.id));
  const { simas, simamang, harmony } = deckData.projects;

  return (
    <>
      {/* Toolbar — tidak ikut tercetak */}
      <div className="print-hide fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md border-b border-border shadow-xs">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <a
              href="/"
              className="text-base sm:text-lg font-black text-text tracking-tight hover:text-accent transition-colors shrink-0"
              title="Kembali ke halaman utama"
            >
              SMI<span className="text-accent">.</span>
            </a>
            <span className="h-4 w-px bg-border shrink-0" />
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="px-2 py-0.5 text-[11px] font-bold bg-accent-lighter text-accent rounded-md shrink-0">
                JP Deck
              </span>
              <span className="text-xs text-text-muted truncate hidden lg:inline">
                Junior Programmer · DLH DKI Jakarta
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="/"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-text-secondary hover:text-accent hover:bg-bg rounded-lg border border-border transition-colors font-medium shrink-0"
              title="Kembali ke halaman utama"
            >
              <ArrowLeft size={13} />
              <span className="hidden sm:inline">Home</span>
            </a>

            <a
              href="/deck-webdev"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-text-secondary hover:text-accent hover:bg-bg rounded-lg border border-border transition-colors font-medium shrink-0"
              title="Buka Web Dev Deck"
            >
              <span className="hidden sm:inline">Web Dev Deck</span>
              <span className="sm:hidden">Web Dev</span>
              <ArrowRight size={13} />
            </a>

            <a
              href="/deck-qa"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-text-secondary hover:text-accent hover:bg-bg rounded-lg border border-border transition-colors font-medium shrink-0"
              title="Buka QA Deck"
            >
              <span className="hidden sm:inline">QA Deck</span>
              <span className="sm:hidden">QA</span>
              <ArrowRight size={13} />
            </a>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 bg-accent text-white text-xs font-semibold rounded-lg hover:bg-accent-hover transition-colors cursor-pointer shadow-xs active:scale-95 shrink-0"
              title="Ekspor sebagai PDF A4 landscape"
            >
              <FileDown size={14} />
              <span className="hidden sm:inline">Export PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>

            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="deck-container pt-16 print-pt-0">
        {/* ==================== SLIDE 1 — COVER ==================== */}
        <Slide>
          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-6 lg:gap-8 print:gap-6 items-center">
              {/* Foto */}
              <div className="lg:col-span-3 print:col-span-3 flex flex-col items-center lg:items-start print:items-start">
                <div className="relative">
                  <div className="w-44 h-56 sm:w-52 sm:h-64 print:w-44 print:h-56 rounded-2xl overflow-hidden border-2 border-border shadow-md print:shadow-none bg-slate-100">
                    <img
                      src="/foto/profile.jpg"
                      alt={profile.name}
                      className="w-full h-full object-cover object-top"
                      loading="eager"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-full h-full rounded-2xl border-2 border-accent/30 -z-10 hidden sm:block print:hidden" />
                </div>
                <div className="mt-3 px-3 py-1.5 rounded-lg bg-bg border border-border text-center print:text-left w-44 sm:w-52 print:w-44">
                  <p className="text-[10.5px] font-semibold text-accent print:text-[9.5px]">
                    Terbuka untuk posisi penuh waktu
                  </p>
                  <p className="text-[9.5px] text-text-muted print:text-[8.5px]">
                    Jakarta, Indonesia · Kontrak 1 tahun
                  </p>
                </div>
              </div>

              {/* Kredensial */}
              <div className="lg:col-span-9 print:col-span-9 text-center lg:text-left print:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-lighter border border-accent/20 mb-3 print:mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse print:animate-none" />
                  <span className="text-accent text-[11px] font-bold uppercase tracking-wider print:text-[10px]">
                    Portofolio Junior Programmer · 2026
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text tracking-tight mb-2 print:text-[34px] print:leading-tight">
                  {profile.name}
                </h1>

                <p className="text-base sm:text-lg lg:text-xl text-accent font-semibold mb-2 print:text-[16px]">
                  {deckData.headline}
                </p>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-3 print:text-[11.5px] print:mb-2.5 max-w-2xl text-justify">
                  {deckData.tagline}. Terbiasa membangun antarmuka web yang responsif, menghubungkannya
                  ke REST API, dan menguji hasilnya sampai diterima pengguna.
                </p>

                {/* Target lamaran */}
                <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-1.5 rounded-lg bg-bg border border-border mb-4 print:mb-3 max-w-xl text-left">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider print:text-[8.5px]">
                    Dilamar untuk
                  </span>
                  <span className="text-[11px] font-semibold text-text print:text-[10px]">
                    {deckData.position}
                  </span>
                  <span className="text-[11px] text-text-muted print:text-[9px]">
                    — {deckData.agency}
                  </span>
                </div>

                {/* Badge keahlian */}
                <div className="flex flex-wrap justify-center lg:justify-start print:justify-start gap-1.5 sm:gap-2 mb-4 print:mb-3">
                  {deckData.coverBadges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2.5 py-1 text-xs font-semibold text-text-secondary bg-bg rounded-lg border border-border print:px-2 print:py-0.5 print:text-[10px]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Fakta singkat */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-4 print:mb-3 max-w-xl text-left">
                  <div className="p-2.5 bg-bg rounded-xl border border-border print:p-2">
                    <p className="text-[10px] text-text-muted font-medium uppercase print:text-[8.5px]">
                      Pendidikan
                    </p>
                    <p className="text-xs font-bold text-text mt-0.5 print:text-[10.5px]">
                      S1 Teknik Informatika
                    </p>
                    <p className="text-[10px] text-accent print:text-[9px]">ITERA · IPK 3.56</p>
                  </div>
                  <div className="p-2.5 bg-bg rounded-xl border border-border print:p-2">
                    <p className="text-[10px] text-text-muted font-medium uppercase print:text-[8.5px]">
                      Pengalaman
                    </p>
                    <p className="text-xs font-bold text-text mt-0.5 print:text-[10.5px]">1+ tahun</p>
                    <p className="text-[10px] text-accent print:text-[9px]">3 sistem web</p>
                  </div>
                  <div className="p-2.5 bg-bg rounded-xl border border-border print:p-2">
                    <p className="text-[10px] text-text-muted font-medium uppercase print:text-[8.5px]">
                      Keahlian inti
                    </p>
                    <p className="text-xs font-bold text-text mt-0.5 print:text-[10.5px]">React.js</p>
                    <p className="text-[10px] text-accent print:text-[9px]">REST API · Responsive</p>
                  </div>
                </div>

                {/* Kontak */}
                <div className="flex flex-wrap justify-center lg:justify-start print:justify-start gap-x-5 gap-y-1.5 text-xs text-text-muted print:text-[10px]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Mail size={13} className="text-accent shrink-0" /> {profile.links.email}
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <LinkedinIcon size={13} className="text-accent shrink-0" /> linkedin.com/in/saktimujahid
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <ExternalLink size={13} className="text-accent shrink-0" /> sakti-mujahid.vercel.app
                  </span>
                </div>
              </div>
            </div>
          </div>
          <SlideFooter slideNumber={1} />
        </Slide>

        {/* ==================== SLIDE 2 — SEKILAS ==================== */}
        <Slide>
          <SlideHeader
            label="Sekilas"
            title="Rekam Jejak dalam Angka"
            subtitle="Hasil kerja pada sistem informasi yang sudah dipakai pengguna nyata — kampus dan pemerintah daerah."
          />

          <div className="flex-1 flex flex-col justify-center gap-3 print:gap-2 my-auto">
            {/* Pita metrik */}
            <div className="grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 rounded-xl border border-border bg-bg overflow-hidden">
              {deckData.metrics.map((m, i) => (
                <div
                  key={m.label}
                  className={`p-3.5 print:p-2.5 ${
                    i < 3 ? "lg:border-r print:border-r border-border" : ""
                  }`}
                >
                  <p className="text-2xl sm:text-3xl font-black text-accent tracking-tight print:text-[22px]">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-text leading-snug mt-0.5 print:text-[11px]">
                    {m.label}
                  </p>
                  <p className="text-[11px] text-accent font-medium mt-0.5 print:text-[9.5px]">
                    {m.context}
                  </p>
                  <p className="text-[10px] text-text-muted mt-1 print:text-[8.5px] leading-tight">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-3.5 sm:gap-4 print:gap-2.5 items-stretch">
              {/* Ringkasan */}
              <div className="lg:col-span-7 print:col-span-7 p-4 bg-bg rounded-xl border border-border flex flex-col justify-between print:p-2.5">
                <p className="text-xs font-bold text-text uppercase tracking-wider mb-1.5 print:text-[10px] flex items-center gap-1.5">
                  <FileText size={14} className="text-accent" /> Ringkasan Profil
                </p>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed text-justify print:text-[10px] print:leading-normal mb-2.5">
                  {deckData.shortSummary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted print:gap-1.5 print:text-[9px] pt-2 border-t border-border-light">
                  <span className="font-semibold text-text">Fokus:</span>
                  <span className="px-2 py-0.5 bg-surface rounded border border-border">
                    Frontend React
                  </span>
                  <span className="px-2 py-0.5 bg-surface rounded border border-border">
                    Integrasi API
                  </span>
                  <span className="px-2 py-0.5 bg-surface rounded border border-border">
                    Sistem informasi pemerintahan
                  </span>
                </div>
              </div>

              {/* Relevansi instansi */}
              <div className="lg:col-span-5 print:col-span-5 p-4 bg-bg rounded-xl border border-border flex flex-col justify-between print:p-2.5">
                <p className="text-xs font-bold text-text uppercase tracking-wider mb-1.5 print:text-[10px] flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-accent" /> {deckData.dlhRelevance.title}
                </p>
                <div className="space-y-1.5 text-xs print:text-[9.5px]">
                  {deckData.dlhRelevance.points.map((pt) => (
                    <div key={pt.label} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="text-accent mt-0.5 shrink-0" />
                      <p className="text-text-secondary leading-tight">
                        <strong className="text-text">{pt.label}:</strong> {pt.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Kredensial akademik */}
            <div className="p-2.5 bg-bg rounded-xl border border-border flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted print:p-2 print:text-[9px]">
              <div className="flex items-center gap-2">
                <GraduationCap size={15} className="text-accent" />
                <span className="font-semibold text-text">{profile.university}</span>
                <span>— {profile.major}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 bg-accent-lighter text-accent font-bold rounded-md">
                  IPK 3.56 / 4.00
                </span>
                <span>Lulus dengan predikat Cum Laude</span>
              </div>
            </div>
          </div>

          <SlideFooter slideNumber={2} />
        </Slide>

        {/* ==================== SLIDE 3 — KESESUAIAN PERSYARATAN ==================== */}
        <Slide>
          <SlideHeader
            label="Kesesuaian Persyaratan"
            title="Persyaratan Lowongan & Bukti Kerja"
            subtitle={deckData.fit.intro}
          />

          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="grid grid-cols-12 bg-bg border-b border-border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted print:text-[8.5px]">
                <span className="col-span-4">Persyaratan khusus</span>
                <span className="col-span-8">Bukti & pengalaman</span>
              </div>
              {deckData.fit.rows.map((row, i) => (
                <div
                  key={row.requirement}
                  className={`grid grid-cols-12 gap-2 px-3 py-2 print:py-1.5 ${
                    i % 2 === 1 ? "bg-bg" : "bg-surface"
                  } ${i !== deckData.fit.rows.length - 1 ? "border-b border-border-light" : ""}`}
                >
                  <div className="col-span-4 flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-accent mt-0.5 shrink-0" />
                    <p className="text-xs font-bold text-text leading-snug print:text-[10.5px]">
                      {row.requirement}
                    </p>
                  </div>
                  <div className="col-span-8">
                    <p className="text-[11.5px] sm:text-xs text-text-secondary leading-relaxed text-justify print:text-[10px] print:leading-snug">
                      {row.evidence}
                    </p>
                    <p className="text-[10px] font-semibold text-accent mt-0.5 print:text-[8.5px]">
                      {row.proof}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SlideFooter slideNumber={3} />
        </Slide>

        {/* ==================== SLIDE 4 — KEAHLIAN & ALUR KERJA ==================== */}
        <Slide>
          <SlideHeader
            label="Keahlian"
            title="Perangkat Kerja & Alur Pengembangan"
            subtitle="Tumpukan teknologi yang dipakai sehari-hari, dari menyusun tampilan sampai merilis ke server."
          />

          <div className="flex-1 flex flex-col justify-center gap-3.5 sm:gap-4 print:gap-2.5 my-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 print:grid-cols-3 gap-3.5 sm:gap-4 print:gap-2.5">
              {deckData.skillGroups.map((group) => {
                const Icon = skillIcons[group.icon] || Code2;
                return (
                  <div
                    key={group.category}
                    className="p-4 bg-bg rounded-xl border border-border flex flex-col print:p-3"
                  >
                    <div className="flex items-center gap-2.5 mb-3 print:mb-2 pb-2.5 border-b border-border-light">
                      <div className="w-8 h-8 rounded-lg bg-accent-lighter flex items-center justify-center shrink-0 print:w-6 print:h-6">
                        <Icon size={16} className="text-accent" strokeWidth={2} />
                      </div>
                      <h3 className="text-xs sm:text-sm font-bold text-text print:text-[11.5px]">
                        {group.category}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5 print:gap-1">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 text-[11px] font-medium text-text-secondary bg-surface rounded-lg border border-border-light print:px-2 print:py-0.5 print:text-[9.5px]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Alur kerja */}
            <div className="p-3 sm:p-3.5 bg-bg rounded-xl border border-border print:p-2.5">
              <p className="text-[10.5px] font-bold text-text uppercase tracking-wider mb-2 print:text-[9.5px] flex items-center gap-1.5">
                <Layers size={13} className="text-accent" /> Alur Kerja yang Saya Terapkan
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 print:grid-cols-5 gap-2 text-center text-xs print:text-[9px]">
                {deckData.workflow.map((w) => (
                  <div
                    key={w.step}
                    className="p-2 bg-surface rounded-lg border border-border-light"
                  >
                    <p className="font-bold text-accent">{w.step}</p>
                    <p className="text-[10px] text-text-muted mt-0.5 print:text-[8px] leading-tight">
                      {w.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SlideFooter slideNumber={4} />
        </Slide>

        {/* ==================== SLIDE 5 — PROYEK UTAMA: SIMAS ==================== */}
        <Slide>
          <SlideHeader
            label="Proyek Utama"
            title={`${simas.name} — Korespondensi Pemerintah Multi-Instansi`}
            subtitle={simas.kicker}
          />

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 print:grid-cols-12 gap-5 print:gap-4 items-center my-auto">
            <div className="lg:col-span-7 print:col-span-7 flex flex-col gap-2.5">
              <BrowserFrame
                src={simas.image}
                alt={`Tampilan ${simas.name}`}
                domain={simas.domain}
                badge={simas.badge}
              />
              <div className="p-2.5 sm:p-3 bg-bg rounded-xl border border-border flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold text-text-muted uppercase print:text-[8.5px]">
                  Teknologi:
                </span>
                <div className="flex flex-wrap gap-1">
                  {simas.stack.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-medium text-accent bg-accent-lighter rounded print:text-[8px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 print:col-span-5 flex flex-col gap-2.5">
              <div className="p-3.5 bg-bg rounded-xl border border-border print:p-3">
                <p className="text-[11px] font-bold text-text uppercase tracking-wider mb-1.5 print:text-[9.5px]">
                  Ringkasan Peran
                </p>
                <p className="text-xs text-text-secondary leading-relaxed text-justify print:text-[10px] print:leading-relaxed">
                  {simas.summary}
                </p>
              </div>

              <div className="p-3.5 bg-bg rounded-xl border border-border print:p-3">
                <p className="text-[11px] font-bold text-text uppercase tracking-wider mb-2 print:text-[9.5px]">
                  Kontribusi Teknis
                </p>
                <ul className="space-y-1.5 print:space-y-1">
                  {simas.points.map((pt) => (
                    <li
                      key={pt}
                      className="text-[11.5px] text-text-secondary flex items-start gap-1.5 print:text-[9.5px] leading-snug"
                    >
                      <CheckCircle2 size={12} className="text-accent mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <SlideFooter slideNumber={5} />
        </Slide>

        {/* ==================== SLIDE 6 — DUA PROYEK LAIN ==================== */}
        <Slide>
          <SlideHeader
            label="Proyek Lain"
            title="Portal Layanan Publik & Sistem Kampus"
            subtitle="Dua sistem lain yang saya kembangkan dari sisi antarmuka dan integrasi data."
          />

          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-3 sm:gap-4 print:gap-2.5">
              {[simamang, harmony].map((project) => (
                <div
                  key={project.name}
                  className="p-4 sm:p-4 bg-bg rounded-xl border border-border flex flex-col justify-between print:p-3.5"
                >
                  <div>
                    <BrowserFrame
                      src={project.image}
                      alt={`Tampilan ${project.name}`}
                      domain={project.kicker}
                      ratio="aspect-[16/5.5]"
                    />

                    <h3 className="text-base sm:text-lg font-bold text-text mt-3 print:text-sm print:mt-2">
                      {project.name}
                    </h3>

                    <p className="text-xs text-text-secondary leading-relaxed mb-2.5 text-justify print:text-[10px] print:leading-relaxed print:mb-2">
                      {project.summary}
                    </p>

                    <ul className="space-y-1.5 print:space-y-1">
                    {project.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-xs text-text-secondary flex items-start gap-2 print:text-[9.5px] print:leading-tight"
                      >
                        <CheckCircle2 size={12} className="text-accent mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  </div>

                  <div className="pt-2.5 mt-2.5 border-t border-border-light flex flex-wrap items-center justify-between gap-1">
                    <span className="text-[10px] text-text-muted uppercase font-semibold print:text-[8px]">
                      Teknologi:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {project.stack.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-[10px] font-medium text-accent bg-accent-lighter rounded print:text-[8px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <SlideFooter slideNumber={6} />
        </Slide>

        {/* ==================== SLIDE 7 — PENGALAMAN & SERTIFIKASI ==================== */}
        <Slide>
          <SlideHeader
            label="Latar Belakang"
            title="Pengalaman Kerja & Sertifikasi"
            subtitle="Pengalaman pengembangan sistem nyata, dilengkapi kredensial rekayasa perangkat lunak."
          />

          <div className="flex-1 flex flex-col justify-center my-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 print:grid-cols-2 gap-3 sm:gap-4 print:gap-2.5">
              <div>
                <h3 className="text-xs font-bold text-text uppercase tracking-wider mb-2.5 print:mb-1.5 print:text-[10px] flex items-center gap-1.5">
                  <Award size={14} className="text-accent" /> Peran Pengembangan
                </h3>
                <div className="space-y-2.5 print:space-y-1.5">
                  {jpExperience.map((exp) => (
                    <div key={exp.id} className="p-3 bg-bg rounded-xl border border-border print:p-2">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs sm:text-sm font-bold text-text print:text-[11px] leading-tight">
                          {exp.title}
                        </p>
                        <span className="text-[10px] text-text-muted font-medium whitespace-nowrap print:text-[8.5px]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-[11px] text-accent font-semibold mt-0.5 print:text-[9.5px]">
                        {exp.organization}
                      </p>
                      <p className="text-[10.5px] text-text-secondary mt-1 print:text-[8.5px] leading-tight">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-text uppercase tracking-wider mb-2.5 print:mb-1.5 print:text-[10px] flex items-center gap-1.5">
                  <ClipboardCheck size={14} className="text-accent" /> Kredensial Rekayasa Perangkat Lunak
                </h3>
                <div className="space-y-2 print:space-y-1.5">
                  {jpCerts.map((cert, i) => (
                    <a
                      key={i}
                      href={toViewLink(cert.path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-2.5 sm:p-3 bg-bg rounded-xl border border-border hover:border-accent/40 transition-colors print:p-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-text leading-tight print:text-[10px]">
                            {cert.name}
                          </p>
                          <p className="text-[10px] text-accent font-medium mt-0.5 print:text-[8.5px]">
                            {cert.category} · Kredensial terverifikasi
                          </p>
                        </div>
                        <ExternalLink
                          size={12}
                          className="text-text-muted shrink-0 mt-0.5 print:hidden"
                        />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <SlideFooter slideNumber={7} />
        </Slide>

        {/* ==================== SLIDE 8 — PENUTUP ==================== */}
        <Slide>
          <div className="flex-1 flex flex-col justify-center my-auto max-w-4xl mx-auto w-full text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-lighter border border-accent/20 mb-3 mx-auto">
              <span className="text-accent text-[11px] font-bold uppercase tracking-wider print:text-[9.5px]">
                Siap Berkontribusi
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-text mb-2 print:text-[26px]">
              {deckData.closingTitle}
            </h2>

            <p className="text-xs sm:text-sm text-text-secondary mb-5 sm:mb-6 max-w-2xl mx-auto print:text-[11px] print:mb-3.5 leading-relaxed">
              {deckData.closingText}
            </p>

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
                <p className="text-[10px] text-text-muted uppercase font-medium">Portofolio</p>
                <p className="text-xs font-bold text-text truncate mt-0.5">sakti-mujahid.vercel.app</p>
              </a>
            </div>

            <div className="p-3 bg-bg rounded-xl border border-border text-xs text-text-secondary max-w-2xl mx-auto print:p-2.5 print:text-[10px] leading-relaxed">
              <strong className="text-text">Nilai yang saya bawa:</strong>{" "}
              {deckData.valueProposition}
            </div>
          </div>

          <SlideFooter slideNumber={8} />
        </Slide>
      </div>
    </>
  );
}
