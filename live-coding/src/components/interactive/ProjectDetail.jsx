// Halaman /projects/<id>: pembuka satu layar, cerita proyek, kontribusi, tampilan situsnya, dan foto dokumentasi.
// Gambar bertumpuk bergerak dengan kecepatan berbeda, dan layar HP ikut bergulir bersama halaman.
import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Shell from "./Shell";
import Contact from "./Contact";
import { useLanguage } from "../../lib/language";
import { inLanguage } from "../../data/projectsIndonesian";
import projects from "../../data/projects";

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

function GiantName({ name }) {
  const [ref, x] = usePassing(["4%", "-18%"]);
  return <motion.span ref={ref} className="project-giant" style={{ x }} aria-hidden="true">{name}</motion.span>;
}

function Hero({ project, facts, lead }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["0%", "22%"]);
  return (
    <header ref={ref} className="project-hero">
      {project.image && <motion.img src={project.image} alt="" style={{ y }} />}
      <div className="wrap project-title">
        <h1><span>{project.name}</span></h1>
        <p>{lead}</p>
      </div>
      <dl className="wrap project-facts">
        {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </header>
  );
}

// saat diarahkan kursor, warna dan gambar proyek tujuan menyapu masuk dari sisi panahnya
function Neighbor({ className, label, project }) {
  const { id, name, colors, accent, image } = project;
  return (
    <a className={className} href={`/projects/${id}`} style={{ "--to": accent ?? colors?.[0] }}>
      <span className="neighbor-sweep" aria-hidden="true">{image && <img src={image} alt="" loading="lazy" />}</span>
      <span>{label}</span>
      <strong>{name}</strong>
      <svg viewBox="0 0 150 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M0 12h147M136 2l11 10-11 10" /></svg>
    </a>
  );
}

function Detail({ project }) {
  const { t, lang } = useLanguage();
  const { id, name, category, role, shortDescription, description, keyContribution, metrics, techStack, image, colors, link, github } =
    inLanguage(project, lang);
  const gallery = photos.filter(([path]) => path.includes(`/project-photos/${id}/`));
  const beside = (step) => projects[(projects.indexOf(project) + step + projects.length) % projects.length];
  const shotAlt = `${name}, ${t("screenshot")}`;

  useEffect(() => {
    document.title = `${name} | Sakti Mujahid`;
  }, [name]);

  return (
    <div className="project" style={{ "--tint": colors?.[0] }}>
      <Hero
        project={project}
        lead={shortDescription}
        facts={[[t("Role"), role], [t("Type"), category], [t("Built with"), techStack.join(", ")]]}
      />

      <section className="project-about">
        <div className="wrap">
          <h2>{t("The project")}</h2>
          <p>{description}</p>
          <div className="project-links">
            {link && <a className="project-visit" href={link} target="_blank" rel="noopener noreferrer">{t("Visit site")} <ArrowRight size={20} aria-hidden="true" /></a>}
            {github && <a className="project-visit" href={github} target="_blank" rel="noopener noreferrer">GitHub <ArrowRight size={20} aria-hidden="true" /></a>}
          </div>
        </div>
        <GiantName name={name} />
      </section>

      {(keyContribution.length > 0 || image) && (
        <section className="section wrap project-split">
          {keyContribution.length > 0 && (
            <div>
              <h2>{t("What I did")}</h2>
              <ul className="project-work">
                {keyContribution.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
          {image && (
            <div className="project-shots">
              <Shot className="shot-screen" src={image} alt={shotAlt} drift={24} />
              <PhoneShot src={`/projects/phone/${id}.webp`} alt={`${shotAlt} (${t("phone")})`} />
            </div>
          )}
          {metrics && (
            <dl className="project-metrics">
              {metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
        </section>
      )}

      {colors && (
        <section className="section project-look">
          <div className="wrap">
            <h2>{t("The interface")}</h2>
            <ul className="project-colors" aria-label={t("Colors")}>
              {colors.map((color) => <li key={color}><i style={{ background: color }} /> {color}</li>)}
            </ul>
            <div className="project-layers">
              <Shot className="layer-back" src={`/projects/detail/${id}-a.webp`} alt={shotAlt} drift={20} />
              <Shot className="layer-front" src={`/projects/detail/${id}-b.webp`} alt={shotAlt} drift={70} />
            </div>
          </div>
        </section>
      )}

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
