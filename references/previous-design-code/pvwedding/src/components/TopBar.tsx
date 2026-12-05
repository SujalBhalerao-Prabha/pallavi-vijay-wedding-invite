import { forwardRef } from "react";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface Props {
  onOpenMenu: () => void;
}

export const TopBar = forwardRef<HTMLDivElement, Props>(function TopBar({ onOpenMenu }, ref) {
  const { t } = useI18n();
  return (
    <div className="topbar" ref={ref}>
      <div className="mark">
        {WEDDING.monogram.split("").join(" \u00B7 ")}
      </div>
      <div className="bar-right">
        <LanguageSwitcher />
        <button type="button" className="menu-btn" onClick={onOpenMenu} aria-label={t("nav.menu")}>
          <i />
          <i />
        </button>
      </div>
    </div>
  );
});
