// Menyediakan bahasa pilihan pengunjung untuk halaman di dalamnya; pilihannya diingat antarhalaman.
import { useEffect, useMemo, useState } from "react";
import { LanguageContext, translate } from "../../lib/language";

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => (localStorage.getItem("language") === "id" ? "id" : "en"));
  const language = useMemo(() => ({ lang, setLang, t: (text) => translate(lang, text) }), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("language", lang);
  }, [lang]);

  return <LanguageContext value={language}>{children}</LanguageContext>;
}
