// Halaman /projects/<id>: foto pembuka satu layar, tentang proyek, tampilan di laptop dan HP, cerita STAR, dan foto dokumentasi.
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Shell from "./Shell";
import Contact from "./Contact";
import { useLanguage } from "../../lib/language";
import { inLanguage } from "../../data/projectsIndonesian";
import projects from "../../data/projects";
import projectStories from "../../data/projectStories";

// foto yang ditaruh di src/assets/project-photos/<id>/ langsung ikut tampil
const photos = Object.entries(
  import.meta.glob("../../assets/project-photos/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", {
    eager: true, query: "?url", import: "default",
  })
);

// posisi elemen di layar: 0 saat muncul dari bawah, 1 saat hilang di atas
function usePassing(range) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return [ref, useTransform(scrollYProgress, [0, 1], still ? [0, 0] : range)];
}

// gambar yang filenya belum ada tidak ditampilkan
function Shot({ src, alt, className, drift }) {
  const [ref, y] = usePassing([drift, -drift]);
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <motion.div ref={ref} className={className} style={{ y }}>
      <img src={src} alt={alt} loading="lazy" onError={() => setMissing(true)} />
    </motion.div>
  );
}

function PhoneShot({ src, alt }) {
  const [ref, scrolled] = usePassing([0, 45]);
  const objectPosition = useMotionTemplate`50% ${scrolled}%`;
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <div ref={ref} className="shot-phone">
      <motion.img src={src} alt={alt} loading="lazy" style={{ objectPosition }} onError={() => setMissing(true)} />
    </div>
  );
}

// proyek tanpa foto latar tetap tampil dengan latar hitam
function Backdrop({ id, ...props }) {
  const [missing, setMissing] = useState(false);
  return missing ? null : <motion.img src={`/projects/hero/${id}.webp`} alt="" onError={() => setMissing(true)} {...props} />;
}

function Hero({ project, lead, children }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["0%", "18%"]);
  return (
    <header ref={ref} className="project-hero">
      <Backdrop id={project.id} style={{ y }} />
      <div className="wrap project-title">
        <h1><span>{project.name}</span></h1>
        <p>{lead}</p>
        {children}
      </div>
    </header>
  );
}

function Story({ story }) {
  const { t, lang } = useLanguage();
  const [figure, title, text, result] = story[lang] ?? story.en;
  return (
    <li>
      <div className="story-head">
        <h3>{title}</h3>
        <strong>{figure}</strong>
        {story.link && <a className="link" href={story.link} target="_blank" rel="noopener noreferrer">{t("Visit site")}</a>}
      </div>
      <div className="story-text">
        <p>{text}</p>
        <p><strong>{result}</strong></p>
      </div>
    </li>
  );
}

// saat diarahkan kursor, foto proyek tujuan menyapu masuk dari sisi panahnya
function Neighbor({ className, label, project }) {
  const { id, name } = project;
  return (
    <a className={className} href={`/projects/${id}`}>
      <span className="neighbor-sweep" aria-hidden="true"><Backdrop id={id} loading="lazy" /></span>
      <span>{label}</span>
      <strong>{name}</strong>
      <svg viewBox="0 0 150 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M0 12h147M136 2l11 10-11 10" /></svg>
    </a>
  );
}

function Detail({ project }) {
  const { t, lang } = useLanguage();
  const { id, name, category, role, shortDescription, description, techStack, fromScratch, image, link, github } =
    inLanguage(project, lang);
  const gallery = photos.filter(([path]) => path.includes(`/project-photos/${id}/`));
  const beside = (step) => projects[(projects.indexOf(project) + step + projects.length) % projects.length];
  const shotAlt = `${name}, ${t("screenshot")}`;

  useEffect(() => {
    document.title = `${name} | Sakti Mujahid`;
  }, [name]);

  return (
    <div className="project">
      <Hero project={project} lead={shortDescription}>
        <div className="project-links">
          {link && <a className="project-visit" href={link} target="_blank" rel="noopener noreferrer">{t("Visit site")} <ArrowRight size={20} aria-hidden="true" /></a>}
          {github && <a className="project-visit" href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowRight size={20} aria-hidden="true" /></a>}
        </div>
      </Hero>

      <section className="section wrap project-about">
        <div>
          <h2>{t("The project")}</h2>
          <p>{description}</p>
        </div>
        <dl className="project-facts">
          {[[t("Role"), role], [t("Type"), category], [t("Starting point"), t(fromScratch ? "Built from scratch" : "Existing system")], [t("Built with"), techStack.join(", ")]].map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      {image && (
        <div className="wrap project-shots">
          <Shot className="shot-screen" src={image} alt={shotAlt} drift={24} />
          <PhoneShot src={`/projects/phone/${id}.webp`} alt={`${shotAlt} (${t("phone")})`} />
        </div>
      )}

      <section className="section wrap">
        <h2>{t("What I did")}</h2>
        <ol className="project-work">
          {projectStories[id].map((story) => <Story key={story.en[1]} story={story} />)}
        </ol>
      </section>

      {gallery.length > 0 && (
        <section className="section wrap">
          <h2>{t("Documentation")}</h2>
          <ul className="project-photos">
            {gallery.map(([path, src], i) => (
              <li key={path}>
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <img src={src} alt={`${name}, ${t("photo")} ${i + 1}`} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="project-nav" aria-label={t("Projects")}>
        <Neighbor className="project-prev" label={t("Previous project")} project={beside(-1)} />
        <Neighbor className="project-next" label={t("Next project")} project={beside(1)} />
      </nav>
      <Contact />
    </div>
  );
}

function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="section wrap">
      <h1 className="project-missing">{t("This project page does not exist")}</h1>
      <p className="contact-actions"><a className="button" href="/interactive#projects">{t("All projects")}</a></p>
    </div>
  );
}

export default function ProjectDetail({ id }) {
  const project = projects.find((item) => item.id === id);
  return (
    <Shell backTo="/interactive#projects" backLabel="All projects">
      {project ? <Detail project={project} /> : <NotFound />}
    </Shell>
  );
}
