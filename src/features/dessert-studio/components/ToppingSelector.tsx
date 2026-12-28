import Image from "next/image";
import {
  SUNDAE_EXTRA_TOPPINGS,
  type SundaeExtraToppingKey,
} from "@/data/dessert-customizer";
import { type SundaeExtraToppingsState } from "@/store/builder-store";

interface ToppingSelectorProps {
  hasContent: boolean;
  isMilkshake: boolean;
  toppings: SundaeExtraToppingsState;
  onToggleTopping: (key: SundaeExtraToppingKey) => void;
}

export function ToppingSelector({
  hasContent,
  isMilkshake,
  toppings,
  onToggleTopping,
}: ToppingSelectorProps) {
  return (
    <div className="space-y-2">
      {!hasContent && (
        <p className="font-sans text-[11px] font-medium text-[#071638]/60">
          Add a {isMilkshake ? "shake flavour" : "scoop"} first to add toppings.
        </p>
      )}
      <div className="grid grid-cols-2 gap-2">
        {SUNDAE_EXTRA_TOPPINGS.map((t) => {
          const active = toppings[t.key];
          return (
            <button
              key={t.key}
              type="button"
              disabled={!hasContent}
              aria-pressed={active}
              onClick={() => onToggleTopping(t.key)}
              className={`flex min-h-[40px] cursor-pointer items-center gap-2 rounded-2xl border px-2.5 py-1.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                active
                  ? "border-[#FF087A] bg-[#FF087A]/10 text-[#FF087A]"
                  : "border-[#071638]/10 bg-white text-[#071638] hover:border-[#FF087A]/50"
              }`}
            >
              <span className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#FFF5E7]">
                <Image
                  src={t.url}
                  alt=""
                  fill
                  unoptimized
                  sizes="24px"
                  className="object-contain p-0.5"
                />
              </span>
              <span className="font-sans text-[11.5px] font-bold leading-tight">
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
