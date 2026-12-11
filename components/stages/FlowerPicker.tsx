"use client";

import Image from "next/image";
import { Minus } from "lucide-react";
import { flowers } from "../../data/data";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useBouquet } from "../../context/BouquetContext";
import { useLanguage } from "@/context/LanguageContext";
import { createFlowerCountMap } from "@/lib/bouquet-utils";
import { FLOWER_COPY, S, toFaDigits, tr } from "@/lib/i18n";
import type { Flower } from "@/types/bouquet";

const flowersData = flowers as Flower[];

export default function FlowerPicker() {
  const { bouquet, totalFlowers, addFlower, removeFlower } = useBouquet();
  const { lang } = useLanguage();
  const copy = (id: number) => FLOWER_COPY[id];
  const num = (value: number | string) => (lang === "fa" ? toFaDigits(value) : String(value));

  const selectedFlowersMap = createFlowerCountMap(bouquet.flowers);

  return (
    <TooltipProvider disableHoverableContent delayDuration={0}>
      <div className="h-full text-center flower-picker">
        <h1 className="stage-title">{tr(S.pickBlooms, lang)}</h1>
        <p className="stage-description">{tr(S.chooseStems, lang)}</p>

        <div className="flower-grid">
          {flowersData.map((flower) => (
            <Tooltip key={flower.id}>
              <TooltipTrigger asChild>
                <button
                  className="flower-tile"
                  data-selected={Boolean(selectedFlowersMap[flower.id])}
                  disabled={totalFlowers >= 10}
                  aria-label={`${tr(S.addFlower, lang)} ${tr(copy(flower.id).name, lang)}`}
                  onClick={(event) => {
                    event.preventDefault();
                    addFlower(flower);
                  }}
                >
                  <div
                    className={`${
                      flower.size === "small"
                        ? "w-32 h-32"
                        : flower.size === "large"
                        ? "w-48 h-48"
                        : "w-40 h-40"
                     } flower-tile-image flex items-center justify-center transition-transform duration-300 overflow-hidden ${
                      selectedFlowersMap[flower.id]
                        ? "transform -translate-y-2"
                        : ""
                    } hover:transform hover:-translate-y-2`}
                  >
                    <Image
                      src={
                        "/" + bouquet.mode + "/flowers/" + flower.name + ".png"
                      }
                      alt={tr(copy(flower.id).name, lang)}
                      width={
                        flower.size === "small"
                          ? 128
                          : flower.size === "large"
                          ? 192
                          : 160
                      }
                      height={
                        flower.size === "small"
                          ? 128
                          : flower.size === "large"
                          ? 192
                          : 160
                      }
                      className="object-cover"
                      priority
                    />
                  </div>

                  {selectedFlowersMap[flower.id] && (
                    <div className="flex absolute top-0 right-0 justify-center items-center w-5 h-5 text-xs rounded-full bg-primary text-primary-foreground sm:w-6 sm:h-6">
                      {num(selectedFlowersMap[flower.id])}
                    </div>
                  )}
                  <span className="flower-name">{tr(copy(flower.id).name, lang)}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent
                onPointerDownOutside={(e) => e.preventDefault()}
                side="bottom"
                sideOffset={8}
                className="z-10 p-2 w-40 text-center sm:w-48"
              >
                <h3 className="font-bold uppercase text-md">{tr(copy(flower.id).name, lang)}</h3>
                <p className="text-sm">{tr(copy(flower.id).meaning, lang)}</p>
                <p className="text-sm">{tr(S.birthMonth, lang)}: {tr(copy(flower.id).birthMonth, lang)}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap gap-2 justify-center mt-2">
            {Object.entries(selectedFlowersMap).map(([id, count]) => {
              const flower = flowersData.find(
                (f) => f.id === Number.parseInt(id)
              );
              if (!flower) return null;
              return (
                <button
                  key={id}
                  className="px-3 py-1 text-sm rounded-full border transition-colors cursor-pointer border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  onClick={() => removeFlower(Number.parseInt(id))}
                  aria-label={`${tr(S.removeOne, lang)} ${tr(copy(flower.id).name, lang)}`}
                >
                   {tr(copy(flower.id).name, lang)} × {num(count)} <Minus size={13} className="inline" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
        <div className="bloom-meter" aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <span key={index} data-filled={index < totalFlowers} />)}</div>
        <p role="status" className="my-4 text-sm">{num(totalFlowers)} / {num(10)}{totalFlowers < 6 ? S.moreToStart(6 - totalFlowers, lang) : totalFlowers === 10 ? ` · ${tr(S.full, lang)}` : ` · ${tr(S.ready, lang)}`}</p>
      </div>
    </TooltipProvider>
  );
}
