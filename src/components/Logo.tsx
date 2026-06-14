import { useTranslation } from "react-i18next";
import logoUrl from "../assets/brand/logo-handmade.svg";

/** HandMade brand logo. Height-driven; width scales with the artwork. */
export function Logo({ height = 44 }: { height?: number }) {
  const { t } = useTranslation();
  return (
    <img
      src={logoUrl}
      alt={t("common.brand")}
      height={height}
      style={{ height, width: "auto", display: "block" }}
    />
  );
}
