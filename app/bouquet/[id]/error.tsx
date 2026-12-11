"use client";

import { useLanguage } from "@/context/LanguageContext";
import { S, tr } from "@/lib/i18n";

export default function BouquetError({ reset }: { reset: () => void }) {
  const { lang } = useLanguage();
  return <main className="p-8 text-center"><h1>{tr(S.errorTitle, lang)}</h1>
    <p className="my-4">{tr(S.errorBody, lang)}</p>
    <button onClick={reset} className="border px-5 py-3">{tr(S.tryAgain, lang)}</button></main>;
}
