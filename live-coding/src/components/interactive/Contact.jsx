import profile from "../../data/profile";
import { useLanguage } from "./language";

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact">
      <div className="section wrap">
        <h2>{t("Hire me for your next build")}</h2>
        <p>{t("I am open to full-time roles in web development, software engineering, and quality assurance.")}</p>
        <div className="contact-actions">
          <a className="button" href={`mailto:${profile.links.email}`}>{t("Email Sakti")}</a>
          <a className="link" href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
        </div>
      </div>
    </section>
  );
}
