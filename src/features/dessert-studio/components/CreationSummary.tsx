import Image from "next/image";
import { X } from "lucide-react";
import {
  FLAVOUR_BY_ID,
  type FlavourId,
  MILKSHAKE_FLAVOURS,
  type MilkshakeFlavourId,
} from "@/data/dessert-customizer";

interface CreationSummaryProps {
  isMilkshake: boolean;
  scoopCount: number;
  currentScoops: FlavourId[];
  currentLayeredSlot: number;
  milkshakeShake: MilkshakeFlavourId;
  onSelectSlot: (slotIndex: number) => void;
  onRemoveScoop: (slotIndex: number) => void;
}

export function CreationSummary({
  isMilkshake,
  scoopCount,
  currentScoops,
  currentLayeredSlot,
  milkshakeShake,
  onSelectSlot,
  onRemoveScoop,
}: CreationSummaryProps) {
  if (isMilkshake) {
    return (
      <div className="mt-3.5 flex items-center justify-between rounded-2xl border border-[#071638]/10 bg-white/70 px-3.5 py-2.5">
        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#071638]/60">
          SHAKE
        </span>
        <span className="font-sans text-xs font-bold text-[#071638]">
          {milkshakeShake === "empty"
            ? "Empty milkshake glass"
            : `${MILKSHAKE_FLAVOURS.find((d) => d.id === milkshakeShake)?.label ?? ""} Shake`}
        </span>
      </div>
    );
  }

  return (
    <div className="mt-3.5 flex flex-col gap-2">
      {Array.from({ length: scoopCount }, (_, idx) => {
        const isSelected = currentLayeredSlot === idx;
        const fid = currentScoops[idx];
        const meta = fid ? FLAVOUR_BY_ID.get(fid) : null;
        const isDisabledSlot = idx > currentScoops.length;
        const slotTitle = `Scoop 0${idx + 1}`;
        return (
          <div
            key={idx}
            className={`flex w-full items-center justify-between gap-2.5 rounded-2xl border px-3 py-2 transition-colors ${
              isSelected
                ? "border-[#FF087A] bg-white shadow-xs"
                : "border-[#071638]/12 bg-white/65"
            }`}
          >
            <button
              type="button"
              disabled={isDisabledSlot}
              aria-pressed={isSelected}
              aria-label={`${slotTitle}: ${meta ? meta.name : "Empty"}`}
              onClick={() => onSelectSlot(idx)}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left disabled:cursor-not-allowed disabled:opacity-45"
            >
              {meta ? (
                <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#FFF5E7]">
                  <Image
                    src={meta.previewUrl}
                    alt=""
                    fill
                    unoptimized
                    sizes="32px"
                    className="object-contain p-0.5"
                  />
                </span>
              ) : (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-dashed border-[#071638]/30 font-sans text-[11px] font-bold text-[#071638]/55">
                  0{idx + 1}
                </span>
              )}
              <span className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
                <span className="font-sans text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#071638]/55">
                  {slotTitle}
                </span>
                <span className="whitespace-normal break-words font-sans text-xs font-bold leading-snug text-[#071638]">
                  {meta ? meta.name : "Choose flavour"}
                </span>
              </span>
            </button>
            {meta && (
              <button
                type="button"
                aria-label={`Remove ${meta.name} from ${slotTitle}`}
                onClick={() => onRemoveScoop(idx)}
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#071638]/55 transition-colors hover:bg-[#FF087A] hover:text-white"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
