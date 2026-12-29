// Halaman /projects/<id>: cerita satu proyek, kontribusi, dan foto dokumentasinya.
import { useEffect } from "react";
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

function Detail({ project }) {
  const { t, lang } = useLanguage();
  const { name, category, role, shortDescription, description, keyContribution, metrics, techStack, image, link, github } =
    inLanguage(project, lang);
  const gallery = photos.filter(([path]) => path.includes(`/project-photos/${project.id}/`));
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  useEffect(() => {
    document.title = `${name} | Sakti Mujahid`;
  }, [name]);

  return (
    <>
      <header className="project-hero">
        {image && <img src={image} alt="" />}
        <div className="wrap">
          <h1>{name}</h1>
          <p className="cover-lead">{shortDescription}</p>
          <dl className="project-facts">
            <div><dt>{t("Role")}</dt><dd>{role}</dd></div>
            <div><dt>{t("Type")}</dt><dd>{category}</dd></div>
            <div><dt>{t("Built with")}</dt><dd>{techStack.join(", ")}</dd></div>
          </dl>
        </div>
      </header>

      <div className="section wrap project-body">
        <section>
          <h2>{t("The project")}</h2>
          <p>{description}</p>
          {metrics && (
            <dl className="project-metrics">
              {metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          )}
          <p className="contact-actions">
            {link && <a className="button" href={link} target="_blank" rel="noopener noreferrer">{t("Visit site")}</a>}
            {github && <a className="link" href={github} target="_blank" rel="noopener noreferrer">GitHub</a>}
          </p>
          {image && <img className="project-shot" src={image} alt={`${name}, ${t("screenshot")}`} loading="lazy" />}
        </section>
        {keyContribution.length > 0 && (
          <section>
            <h2>{t("What I did")}</h2>
            <ul className="project-work">
              {keyContribution.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        )}
        {gallery.length > 0 && (
          <section>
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
      </div>

      <a className="project-next" href={`/projects/${next.id}`}>
        <span className="wrap">
          <span>{t("Next project")}</span>
          <strong>{next.name} <ArrowRight aria-hidden="true" /></strong>
        </span>
      </a>
      <Contact />
    </>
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
