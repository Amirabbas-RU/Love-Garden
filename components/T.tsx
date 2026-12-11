"use client";

import { useLanguage } from "@/context/LanguageContext";
import { tr, type L } from "@/lib/i18n";

export default function T({ of }: { of: L | string }) {
  const { lang } = useLanguage();
  return <>{tr(of, lang)}</>;
}

export function useT() {
  const { lang } = useLanguage();
  return (value: L | string) => tr(value, lang);
}
