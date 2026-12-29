// Situs-situs yang menginspirasi halaman ini
import { useLanguage } from "../../lib/language";

const SITES = ["http://robinmastromarino.com/", "https://cydstumpel.nl/", "https://riccardozanutta.com/", "https://tamalsen.dev/"];

export default function InspiredBy() {
  const { t } = useLanguage();
  return (
    <section className="inspired">
      <div className="wrap">
        <h2>{t("Inspired by")}</h2>
        <ul>
          {SITES.map((url) => (
            <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{new URL(url).hostname}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
