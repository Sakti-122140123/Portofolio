import { useLanguage } from "../../lib/language";

export default function LanguageToggle({ className }) {
  const { lang, setLang } = useLanguage();
  const label = lang === "id" ? "Switch to English" : "Ganti ke bahasa Indonesia";
  return (
    <button type="button" className={className} onClick={() => setLang(lang === "id" ? "en" : "id")} aria-label={label} title={label}>
      <span data-active={lang === "en"}>EN</span>
      <span data-active={lang === "id"}>ID</span>
    </button>
  );
}
