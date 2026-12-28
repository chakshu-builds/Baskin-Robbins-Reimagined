import {
  SUNDAE_SAUCE_OPTIONS,
  type SundaeSauceId,
} from "@/data/dessert-customizer";

interface SauceSelectorProps {
  hasContent: boolean;
  isMilkshake: boolean;
  activeSauce: SundaeSauceId;
  onSelectSauce: (sauce: SundaeSauceId) => void;
}

export function SauceSelector({
  hasContent,
  isMilkshake,
  activeSauce,
  onSelectSauce,
}: SauceSelectorProps) {
  return (
    <div className="space-y-2">
      {!hasContent && (
        <p className="font-sans text-[11px] font-medium text-[#071638]/60">
          Add a {isMilkshake ? "shake flavour" : "scoop"} first to pour sauce.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {SUNDAE_SAUCE_OPTIONS.map((sauce) => {
          const active = activeSauce === sauce.id;
          return (
            <button
              key={sauce.id}
              type="button"
              disabled={!hasContent}
              aria-pressed={active}
              onClick={() => onSelectSauce(sauce.id)}
              className={`min-h-[36px] cursor-pointer rounded-full px-3.5 font-sans text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                active
                  ? "bg-[#071638] text-white"
                  : "border border-[#071638]/12 bg-white text-[#071638] hover:border-[#FF087A]"
              }`}
            >
              {sauce.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
