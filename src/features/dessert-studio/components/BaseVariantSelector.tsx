import { type BaseId } from "@/data/dessert-customizer";

interface BaseVariantSelectorProps {
  variants: { id: BaseId; label: string; supportedScoops: number[] }[];
  activeBaseId: BaseId;
  onSelectVariant: (baseId: BaseId) => void;
}

export function BaseVariantSelector({
  variants,
  activeBaseId,
  onSelectVariant,
}: BaseVariantSelectorProps) {
  if (variants.length <= 1) return null;

  return (
    <div>
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#071638]/70">
        Base style
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {variants.map((variant) => {
          const selected = variant.id === activeBaseId;
          return (
            <button
              key={variant.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                if (selected) return;
                onSelectVariant(variant.id);
              }}
              className={`min-h-[36px] cursor-pointer rounded-full px-3.5 font-sans text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 ${
                selected
                  ? "bg-[#071638] text-white"
                  : "bg-white/60 text-[#071638] hover:bg-white"
              }`}
            >
              {variant.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
