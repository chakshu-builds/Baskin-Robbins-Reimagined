import Image from "next/image";
import { FLAVOUR_SWATCHES, type FlavourId } from "@/data/dessert-customizer";

interface FlavourSelectorProps {
  activeFlavourId: FlavourId | undefined;
  onSelectFlavour: (flavourId: FlavourId) => void;
}

export function FlavourSelector({
  activeFlavourId,
  onSelectFlavour,
}: FlavourSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-x-1.5 gap-y-2.5 sm:grid-cols-4 md:grid-cols-5">
      {FLAVOUR_SWATCHES.map((swatch) => {
        const isSelected = activeFlavourId === swatch.id;
        return (
          <button
            key={swatch.id}
            type="button"
            aria-pressed={isSelected}
            aria-label={swatch.name}
            onClick={() => onSelectFlavour(swatch.id)}
            className="group flex min-h-[44px] cursor-pointer flex-col items-center gap-1 rounded-xl p-1"
          >
            <span
              className={`relative aspect-square w-full max-w-[48px] overflow-hidden rounded-full transition-transform duration-200 group-hover:scale-105 ${
                isSelected
                  ? "bg-white ring-2 ring-[#FF087A] ring-offset-1"
                  : "bg-white/75"
              }`}
            >
              <Image
                src={swatch.previewUrl}
                alt=""
                fill
                unoptimized
                sizes="48px"
                className="object-contain p-0.5"
              />
            </span>
            <span
              className={`text-center font-sans text-[10.5px] font-bold leading-[1.15] ${
                isSelected ? "text-[#FF087A]" : "text-[#071638]/85"
              }`}
            >
              {swatch.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
