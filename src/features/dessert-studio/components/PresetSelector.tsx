import { type DessertPreset } from "@/data/dessert-categories";

interface PresetSelectorProps {
  presets: DessertPreset[];
  activeIndex: number;
  onSelectPreset: (index: number) => void;
}

export function PresetSelector({
  presets,
  activeIndex,
  onSelectPreset,
}: PresetSelectorProps) {
  const activePreset = presets[activeIndex] ?? presets[0];
  if (!activePreset) return null;

  return (
    <div className="mt-4 space-y-4">
      {presets.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {presets.map((preset, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  if (idx === activeIndex) return;
                  onSelectPreset(idx);
                }}
                className={`min-h-[38px] cursor-pointer rounded-full px-3.5 font-sans text-xs font-bold transition-colors ${
                  isSelected
                    ? "bg-[#071638] text-white"
                    : "border border-[#071638]/15 bg-white text-[#071638] hover:border-[#FF087A]"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-[#071638]/10 border-t border-[#071638]/10">
        {activePreset.ingredients.map((item, idx) => (
          <div
            key={`${activePreset.id}-${idx}`}
            className="flex items-center justify-between py-2.5"
          >
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#071638]/60">
              ITEM {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="font-sans text-xs font-bold text-[#071638]">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
