// Proyek sebagai gambar besar berselang-seling; gambar, kartu, dan nomor bergerak
// dengan kecepatan berbeda saat digulir (parallax).
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./language";
import projects from "../../data/projects";
import workProjects from "../../data/workProjects";

// proyek tanpa tangkapan layar tetap ada di beranda
const shown = [...workProjects, ...projects.filter((project) => project.image)];

function Showcase({ project, index }) {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const ref = useRef(null);
  const side = index % 2 ? 1 : -1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 0.4], [side * 90, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const numberY = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const move = (style) => (still ? undefined : style);

  return (
    <li ref={ref} className="showcase">
      <motion.article className="showcase-card" style={move({ x })}>
        <div className="showcase-shot">
          <motion.img src={project.image} alt={`${t("interface")} ${project.name}`} loading="lazy" style={move({ y: imageY })} />
        </div>
        <div className="showcase-text">
          <h3>{project.name}</h3>
          <p>{t(project.role)}</p>
          <p className="showcase-stack">{project.techStack.join(", ")}</p>
          {(project.link || project.github) && (
            <p className="showcase-links">
              {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">{t("Visit site")}</a>}
              {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
            </p>
          )}
        </div>
      </motion.article>
      <motion.span className="showcase-number" style={move({ y: numberY })} aria-hidden="true">{index + 1}</motion.span>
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
