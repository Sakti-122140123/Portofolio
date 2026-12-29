// Proyek sebagai gambar besar berselang-seling. Seluruh gambar adalah tautan ke
// halaman detailnya; gambar dan nomor bergerak dengan kecepatan berbeda saat digulir.
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../../lib/language";
import { inLanguage } from "../../data/projectsIndonesian";
import projects from "../../data/projects";

// proyek tanpa tangkapan layar tetap ada di beranda
const shown = projects.filter((project) => project.image);

function Showcase({ project, index }) {
  const { t, lang } = useLanguage();
  const still = useReducedMotion();
  const ref = useRef(null);
  const side = index % 2 ? 1 : -1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 0.4], [side * 90, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const move = (style) => (still ? undefined : style);
  const { category, role } = inLanguage(project, lang);

  return (
    <li ref={ref} className="showcase">
      <motion.a className="showcase-card" href={`/projects/${project.id}`} style={move({ x })}>
        <span className="showcase-shot">
          <motion.img src={project.image} alt="" loading="lazy" style={move({ y: imageY })} />
        </span>
        <span className="showcase-text">
          <h3>{project.name}</h3>
          <span>{category}</span>
          <span>{role}</span>
          <span className="showcase-more">{t("View project")} <ArrowRight size={20} aria-hidden="true" /></span>
        </span>
        <motion.span className="showcase-number" style={move({ y: numberY })} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </motion.span>
      </motion.a>
    </li>
  );
}

export default function ProjectShowcase() {
  const { t } = useLanguage();
  return (
    <section className="section wrap" id="projects">
      <h2>{t("Projects")}</h2>
      <ol className="showcase-list">
        {shown.map((project, i) => <Showcase key={project.id} project={project} index={i} />)}
      </ol>
    </section>
  );
}
