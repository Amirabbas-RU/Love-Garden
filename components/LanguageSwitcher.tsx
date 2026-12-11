"use client";

import { useLanguage } from "@/context/LanguageContext";
import { S, tr } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { lang, toggle } = useLanguage();
  const label = tr(S.switchLabel, lang);
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      style={{
        position: "fixed",
        top: 14,
        right: 14,
        zIndex: 60,
        minWidth: 54,
        padding: "8px 15px",
        borderRadius: 999,
        border: "1px solid #d8c7ce",
        background: "#fffdf9",
        color: "#744354",
        font: '600 14px var(--font-sans), Arial, sans-serif',
        boxShadow: "0 4px 14px #74435412",
        cursor: "pointer",
      }}
    >
      {tr(S.switchTo, lang)}
    </button>
  );
}