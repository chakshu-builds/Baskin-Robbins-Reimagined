import Image from "next/image";
import {
  DESSERT_CATEGORIES,
  type DessertCategoryItem,
} from "@/data/dessert-categories";
import { LAYERED_BASE_URLS } from "@/data/dessert-customizer";
import { BASE_THUMB_ORDER } from "@/features/dessert-studio/components/StudioIcons";

interface BaseSelectorProps {
  activeCategoryIndex: number;
  onSelectBase: (categoryId: DessertCategoryItem["id"], catIndex: number) => void;
}

export function BaseSelector({
  activeCategoryIndex,
  onSelectBase,
}: BaseSelectorProps) {
  return (
    <div className="mt-3 md:mt-5">
      <p
        data-ds-reveal
        className="font-hero text-[16px] font-normal tracking-tight text-[#071638] md:text-[20px]"
      >
        Pick your base
      </p>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1 md:mt-2.5 lg:grid lg:grid-cols-5 lg:gap-2 lg:overflow-visible">
        {BASE_THUMB_ORDER.map((entry) => {
          const catIndex = DESSERT_CATEGORIES.findIndex(
            (c) => c.id === entry.id
          );
          const isSelected = catIndex === activeCategoryIndex;

          return (
            <button
              key={entry.id}
              data-ds-base
              type="button"
              onClick={() => {
                if (catIndex === activeCategoryIndex) return;
                onSelectBase(entry.id, catIndex);
              }}
              aria-pressed={isSelected}
              className="group flex min-w-[62px] shrink-0 cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 lg:min-w-0"
            >
              <span
                className={`relative flex aspect-square w-[58px] items-center justify-center rounded-full p-1.5 transition-all duration-200 lg:w-full lg:max-w-[68px] ${
                  isSelected
                    ? "bg-white ring-2 ring-[#FF087A] shadow-sm"
                    : "bg-white/45 group-hover:bg-white/75"
                }`}
              >
                <Image
                  src={LAYERED_BASE_URLS[entry.thumbBaseId]}
                  alt=""
                  fill
                  unoptimized
                  sizes="68px"
                  className="object-contain p-1.5"
                />
              </span>
              <span
                className={`text-center font-sans text-[11.5px] font-bold leading-tight transition-colors ${
                  isSelected
                    ? "text-[#FF087A]"
                    : "text-[#071638] group-hover:text-[#FF087A]"
                }`}
              >
                {entry.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
