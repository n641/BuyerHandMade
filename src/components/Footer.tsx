import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { categories } from "../data/catalog";
import "./Footer.css";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <h2 className="footer__brand-title">
            H<span className="footer__brand-title-part1">an</span>d
            <span className="footer__brand-title-part">M</span>
            <span className="footer__brand-title-part1">ade</span>
          </h2>
          <p>{t("footer.blurb")}</p>
        </div>

        <nav className="footer__col" aria-label={t("nav.categories")}>
          <h3>{t("nav.categories")}</h3>
          {categories.slice(0, 5).map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`}>
              {t(`categories.${c.slug}`)}
            </Link>
          ))}
        </nav>

        <nav className="footer__col" aria-label={t("footer.account")}>
          <h3>{t("footer.account")}</h3>
          <Link to="/orders">{t("nav.orders")}</Link>
          <Link to="/favourites">{t("nav.favourites")}</Link>
          <Link to="/profile">{t("nav.profile")}</Link>
          <Link to="/settings">{t("nav.settings")}</Link>
        </nav>

        <nav className="footer__col" aria-label={t("footer.company")}>
          <h3>{t("footer.company")}</h3>
          <Link to="/partner">{t("nav.partner")}</Link>
          <a href="#">{t("footer.about")}</a>
          <a href="#">{t("footer.help")}</a>
        </nav>
      </div>
      <div className="footer__bar">{t("common.copyright", { year })}</div>
    </footer>
  );
}
