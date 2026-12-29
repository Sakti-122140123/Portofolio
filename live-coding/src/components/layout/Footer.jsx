// footer paling bawah halaman — copyright, pemberitahuan pencatatan, dan tautan sosial
import profile from "../../data/profile";
import { useLanguage } from "../../lib/language";
import { GithubIcon, LinkedinIcon } from "../icons/SocialIcons";

const links = [
  { label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", href: profile.links.github, Icon: GithubIcon },
];

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="py-8 bg-bg border-t border-border">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-text-muted text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} {profile.name}</p>
          <p>{t("This site records visits (IP address, approximate location, device, and pages opened) for 90 days.")}</p>
        </div>
        <div className="flex items-center gap-6 shrink-0">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-2 text-sm text-text-secondary hover:text-accent transition-colors"
            >
              <link.Icon size={20} /> {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
