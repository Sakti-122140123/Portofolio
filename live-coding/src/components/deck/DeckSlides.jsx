// Tata letak slide untuk deck QA dan Web Developer; isinya di data/deckQaData.js dan data/deckWebdevData.js
import { DeckToolbar, SlideFooter } from "./DeckParts";
import { toViewLink } from "../../lib/certificates";
import profile from "../../data/profile";
import projects from "../../data/projects";
import { certificates } from "../../data/certificates";
import experience from "../../data/experience";

// nama pendek saja: "AFEnter - Smart Parking Detection" menjadi "AFEnter"
const find = (id) => {
  const project = projects.find((item) => item.id === id);
  return project && { ...project, name: project.name.split(/ [-—] /)[0] };
};

function SiteLink({ project }) {
  const href = project.link ?? project.github;
  return <a href={href} target="_blank" rel="noopener noreferrer">{new URL(href).hostname}</a>;
}

const Shot = ({ project }) => <img className="ds-shot" src={project.image} alt={`${project.name} screenshot`} />;

const Points = ({ items }) => (
  <dl className="ds-points">
    {items.map(({ title, text, link }) => (
      <div key={title}>
        <dt>{link ? <a href={link} target="_blank" rel="noopener noreferrer">{title}</a> : title}</dt>
        <dd>{text}</dd>
      </div>
    ))}
  </dl>
);

// baris boleh diawali `id` proyek; namanya lalu menjadi tautan ke situsnya
function Table({ head, rows, note }) {
  return (
    <div className="ds-body">
      <table className="ds-table">
        <thead><tr>{head.map((name) => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>
          {rows.map(([first, ...cells]) => {
            const project = find(first);
            return (
              <tr key={first + cells[0]}>
                <th scope="row">
                  {project ? <a href={project.link ?? project.github} target="_blank" rel="noopener noreferrer">{project.name}</a> : first}
                </th>
                {cells.map((cell, i) => <td key={i}>{cell}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
      {note && <p className="ds-note">{note}</p>}
    </div>
  );
}

// satu proyek besar
function Project({ id, points }) {
  const project = find(id);
  return (
    <div className="ds-body ds-project">
      <Shot project={project} />
      <p className="ds-note">{project.role}. {project.techStack.join(", ")}. <SiteLink project={project} /></p>
      <Points items={points} />
    </div>
  );
}

// dua atau tiga proyek berdampingan
const Columns = ({ items }) => (
  <div className="ds-body ds-columns" style={{ "--columns": items.length }}>
    {items.map(({ id, points }) => {
      const project = find(id);
      return (
        <article key={id}>
          <Shot project={project} />
          <h3>{project.name}</h3>
          <p className="ds-note">{project.techStack.join(", ")}. <SiteLink project={project} /></p>
          <Points items={points} />
        </article>
      );
    })}
  </div>
);

// proyek tanpa tangkapan layar menampilkan angkanya sebagai grafik batang
const Bars = ({ items }) => (
  <dl className="ds-bars">
    {items.map(([name, value]) => (
      <div key={name}><dt>{name}</dt><dd><span style={{ width: `${value * 1.6}%` }} />{value}%</dd></div>
    ))}
  </dl>
);

const List = ({ items }) => (
  <div className="ds-body ds-list">
    {items.map(({ id, text, result, bars }) => {
      const project = find(id);
      return (
        <article key={id}>
          {bars ? <Bars items={bars} /> : <Shot project={project} />}
          <div>
            <h3>{project.name}</h3>
            <p>{text}</p>
            <p><strong>{result}</strong></p>
            <p className="ds-note">{project.techStack.slice(0, 4).join(", ")}. <SiteLink project={project} /></p>
          </div>
        </article>
      );
    })}
  </div>
);

const Background = ({ roles, certificateIds }) => (
  <div className="ds-body ds-background">
    <div>
      <h3>Experience</h3>
      <dl className="ds-points">
        {roles.map(([id, text]) => {
          const role = experience.find((item) => item.id === id);
          return (
            <div key={id}>
              <dt>{role.title}, {role.organization}</dt>
              <dd>{text} <span className="ds-period">{role.period}</span></dd>
            </div>
          );
        })}
        <div><dt>{profile.university}</dt><dd>Bachelor of Computer Science, GPA 3.56 out of 4.00.</dd></div>
      </dl>
    </div>
    <div>
      <h3>Certificates</h3>
      <ul className="ds-certificates">
        {certificates.filter((cert) => certificateIds.includes(cert.name)).map((cert) => (
          <li key={cert.name}>
            <a href={toViewLink(cert.path)} target="_blank" rel="noopener noreferrer">{cert.name}</a> <span>{cert.category}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const { email, linkedin, github, portfolio } = profile.links;
const contacts = [
  ["Email", `mailto:${email}`, email],
  ["LinkedIn", linkedin, "linkedin.com/in/saktimujahid"],
  ["GitHub", github, "github.com/Sakti-122140123"],
  ["Portfolio", portfolio, "sakti-mujahid.vercel.app"],
];

const Person = ({ photo, children }) => (
  <div className="ds-body ds-person">
    <div>
      {children}
      <dl className="ds-contacts">
        {contacts.map(([name, href, text]) => <div key={name}><dt>{name}</dt><dd><a href={href}>{text}</a></dd></div>)}
      </dl>
    </div>
    <img src={`/foto/portrait-${photo}.webp`} alt={profile.name} />
  </div>
);

const Cover = ({ role, lead, photo }) => (
  <Person photo={photo}>
    <h1>{profile.name}</h1>
    <p className="ds-role">{role}</p>
    <p className="ds-lead">{lead}</p>
  </Person>
);

const Closing = ({ heading, lead, photo }) => (
  <Person photo={photo}>
    <h2>{heading}</h2>
    <p className="ds-lead">{lead}</p>
  </Person>
);

const layouts = { cover: Cover, table: Table, project: Project, columns: Columns, list: List, background: Background, closing: Closing };

export default function DeckSlides({ deck, data, certificateIds }) {
  return (
    <>
      <DeckToolbar deck={deck} />
      <div className="deck-container pt-16 print-pt-0">
        {data.slides.map(({ layout, title, intro, ...content }, i) => {
          const Layout = layouts[layout];
          return (
            <section key={i} className="deck-slide ds" data-layout={layout}>
              {title && (
                <header className="ds-head">
                  <h2>{title}</h2>
                  {intro && <p>{intro}</p>}
                </header>
              )}
              <Layout {...content} certificateIds={certificateIds} />
              <SlideFooter title={data.footer} slideNumber={i + 1} totalSlides={data.slides.length} />
            </section>
          );
        })}
      </div>
    </>
  );
}
