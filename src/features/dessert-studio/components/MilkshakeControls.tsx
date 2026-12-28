import Image from "next/image";
import {
  MILKSHAKE_FLAVOURS,
  type MilkshakeFlavourId,
} from "@/data/dessert-customizer";

interface MilkshakeControlsProps {
  activeShake: MilkshakeFlavourId;
  onSelectShake: (shake: Exclude<MilkshakeFlavourId, "empty">) => void;
}

export function MilkshakeControls({
  activeShake,
  onSelectShake,
}: MilkshakeControlsProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {MILKSHAKE_FLAVOURS.map((drink) => {
        const isSelected = activeShake === drink.id;
        return (
          <button
            key={drink.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelectShake(drink.id)}
            className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition-colors ${
              isSelected
                ? "border-[#FF087A] bg-white shadow-xs"
                : "border-[#071638]/10 bg-white/60 hover:bg-white"
            }`}
          >
            <span
              className={`relative aspect-square w-12 overflow-hidden rounded-full transition-transform duration-200 group-hover:scale-105 ${
                isSelected ? "ring-2 ring-[#FF087A] ring-offset-1" : ""
              }`}
            >
              <Image
                src={drink.previewUrl}
                alt=""
                fill
                unoptimized
                sizes="48px"
                className="object-contain p-0.5"
              />
            </span>
            <span
              className={`font-sans text-xs font-bold ${
                isSelected ? "text-[#FF087A]" : "text-[#071638]"
              }`}
            >
              {drink.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
