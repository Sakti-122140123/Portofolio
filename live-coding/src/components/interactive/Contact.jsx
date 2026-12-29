// Ajakan merekrut: nama besar dengan foto di depannya
import { motion } from "framer-motion";
import profile from "../../data/profile";
import { useLanguage } from "../../lib/language";
import { GithubIcon, LinkedinIcon } from "../icons/SocialIcons";
import Portraits from "./Portraits";

const line = {
  hidden: { clipPath: "inset(-10% -5% 105% -5%)", y: "55%" },
  shown: { clipPath: "inset(-10% -5% -25% -5%)", y: "0%" },
};

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-inner">
        {/* yang dipantau induknya: baris yang masih tertutup clip-path dianggap tidak terlihat oleh browser */}
        <motion.p className="contact-name" initial="hidden" whileInView="shown" viewport={{ once: true }} variants={{ shown: { transition: { staggerChildren: 0.09 } } }}>
          {profile.name.split(" ").map((word) => (
            <motion.span key={word} variants={line} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}>{word} </motion.span>
          ))}
        </motion.p>
        <div className="contact-photo"><Portraits name={profile.name} /></div>
        <div className="contact-intro">
          <h2>{t("Hire me for your next build")}</h2>
          <p>{t("I am open to full-time roles in web development, software engineering, and quality assurance.")}</p>
          <div className="contact-actions">
            <a className="button" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={20} /> LinkedIn</a>
            <a className="button is-plain" href={profile.links.github} target="_blank" rel="noopener noreferrer"><GithubIcon size={20} /> GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}
