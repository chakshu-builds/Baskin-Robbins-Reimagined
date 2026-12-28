interface ScoopCountSelectorProps {
  supportedScoops: number[];
  activeCount: number;
  onSelectCount: (count: number) => void;
}

export function ScoopCountSelector({
  supportedScoops,
  activeCount,
  onSelectCount,
}: ScoopCountSelectorProps) {
  if (supportedScoops.length <= 1) return null;

  return (
    <div>
      <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#071638]/70">
        Number of scoops
      </p>
      <div className="mt-2 flex items-center gap-2.5">
        {supportedScoops.map((count) => {
          const selected = activeCount === count;
          return (
            <button
              key={count}
              type="button"
              aria-pressed={selected}
              aria-label={`${count} ${count === 1 ? "Scoop" : "Scoops"}`}
              onClick={() => onSelectCount(count)}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full font-sans text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 ${
                selected
                  ? "bg-[#FF087A] text-white shadow-[0_6px_16px_rgba(255,8,122,0.28)]"
                  : "border border-[#071638]/15 bg-white/70 text-[#071638] hover:border-[#FF087A] hover:text-[#FF087A]"
              }`}
            >
              {count}
            </button>
          );
        })}
      </div>
    </div>
  );
}
