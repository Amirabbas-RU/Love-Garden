"use client";

import Image from "next/image";
import { Heart, Leaf } from "lucide-react";
import ChoiceGroup from "@/components/ui/ChoiceGroup";
import { useBouquet } from "../../context/BouquetContext";
import { useLanguage } from "@/context/LanguageContext";
import { S, toFaDigits, tr } from "@/lib/i18n";

export default function CardWriter() {
  const { bouquet, setBouquet } = useBouquet();
  const { lang } = useLanguage();
  const num = (value: number | string) => (lang === "fa" ? toFaDigits(value) : String(value));
  return (
    <div className="text-center card-writer">
      <div>
        <h1 className="stage-title">{tr(S.littleNote, lang)}</h1>
        <div className="card-style-picker"><ChoiceGroup name="card-style" legend={tr(S.cardStyle, lang)} hideLegend value={bouquet.presentation?.card ?? "classic"}
          onChange={(card) => setBouquet((previous) => ({ ...previous, presentation: { ribbon: "rose", wrapping: "none", tag: "", ...previous.presentation, card } }))}
          options={(["classic", "blush", "botanical"] as const).map((style) => ({ value: style, label: tr(S[style], lang), preview: <span className="card-style-swatch" data-style={style}>{style === "blush" ? <Heart size={10} /> : style === "botanical" ? <Leaf size={10} /> : null}<span /><span /></span> }))} /></div>
        <div className="card-scene">
          <div className="card-flowers" aria-hidden="true">
            <Image
              src={`/full/flowers/daisy.png`}
              alt="card front"
              width={140}
              height={200}
              className="-rotate-12 hover:-translate-y-4 transition-all duration-300"
            />
            <Image
              src={`/full/flowers/lily.png`}
              alt="card front"
              width={140}
              height={200}
              className="-translate-y-5 hover:-translate-y-4 transition-all duration-300"
            />
            <Image
              src={`/full/flowers/anemone.png`}
              alt="card front"
              width={140}
              height={200}
              className="rotate-12 hover:-translate-y-4 transition-all duration-300"
            />
          </div>

          <div className="writing-card" data-card={bouquet.presentation?.card ?? "classic"}>
            <div className="space-y-4">
              <div className="flex flex-row items-left justify-left gap-2">
                <label htmlFor="recipient">{tr(S.dear, lang)} </label>
                <input
                  id="recipient"
                  maxLength={80}
                  value={bouquet.letter.recipient || ""}
                  onChange={(e) =>
                    setBouquet((prev) => ({
                      ...prev,
                      letter: {
                        ...prev.letter,
                        recipient: e.target.value,
                      },
                    }))
                  }
                  placeholder={tr(S.beloved, lang)}
                  className="border-none bg-transparent focus:outline-none focus:ring-0"
                />{" "}
              </div>
              <div>
                <textarea
                  id="message"
                  aria-label={tr(S.messagePlaceholder, lang)}
                  maxLength={2000}
                  value={bouquet.letter.message || ""}
                  onChange={(e) =>
                    setBouquet((prev) => ({
                      ...prev,
                      letter: {
                        ...prev.letter,
                        message: e.target.value,
                      },
                    }))
                  }
                  placeholder={tr(S.messagePlaceholder, lang)}
                  rows={5}
                   className="w-full border-none bg-transparent focus:outline-none focus:ring-0"
                />
                <p className="character-count">{num(bouquet.letter.message.length)} / {num("2,000")}</p>
              </div>

              <div className="flex flex-col items-right justify-end gap-2">
                <label htmlFor="sender" className="text-right">
                  {tr(S.sincerely, lang)}
                </label>
                <input
                  id="sender"
                  maxLength={80}
                  value={bouquet.letter.sender || ""}
                  onChange={(e) =>
                    setBouquet((prev) => ({
                      ...prev,
                      letter: {
                        ...prev.letter,
                        sender: e.target.value,
                      },
                    }))
                  }
                  placeholder={tr(S.secretAdmirer, lang)}
                  className="border-none bg-transparent text-right focus:outline-none focus:ring-0"
                />
              </div>
            </div>
          </div>

          <div className="card-flowers" aria-hidden="true">
            <Image
              src={`/full/flowers/carnation.png`}
              alt="card front"
              width={140}
              height={200}
              className="-rotate-12 hover:-translate-y-4 transition-all duration-300"
            />
            <Image
              src={`/full/flowers/sunflower.png`}
              alt="card front"
              width={140}
              height={200}
              className="-translate-y-5 hover:-translate-y-4 transition-all duration-300"
            />
            <Image
              src={`/full/flowers/peony.png`}
              alt="card front"
              width={140}
              height={200}
              className="rotate-12 hover:-translate-y-4 transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
