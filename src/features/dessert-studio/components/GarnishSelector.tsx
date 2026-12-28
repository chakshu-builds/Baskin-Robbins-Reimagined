import { type BaseCustomization } from "@/store/builder-store";

type GarnishKey = "cream" | "wafer" | "straw" | "cherry";

interface GarnishSelectorProps {
  hasContent: boolean;
  isMilkshake: boolean;
  customization: BaseCustomization;
  onToggleOption: (key: GarnishKey) => void;
}

export function GarnishSelector({
  hasContent,
  isMilkshake,
  customization,
  onToggleOption,
}: GarnishSelectorProps) {
  const rows: Array<{ key: GarnishKey; label: string }> = [
    ...(isMilkshake ? [{ key: "cream" as const, label: "Whipped Cream" }] : []),
    { key: "wafer", label: "Chocolate Wafer" },
    ...(isMilkshake
      ? [{ key: "straw" as const, label: "Pink Striped Straw" }]
      : []),
    { key: "cherry", label: "Maraschino Cherry" },
  ];

  return (
    <div className="space-y-2.5">
      {!hasContent && (
        <p className="font-sans text-[11px] font-medium text-[#071638]/60">
          Add a {isMilkshake ? "shake flavour" : "scoop"} first to add extras.
        </p>
      )}
      {rows.map((row) => {
        const checked = customization[row.key];
        return (
          <div
            key={row.key}
            className="flex items-center justify-between gap-3 rounded-xl bg-white/80 px-3 py-2"
          >
            <span className="font-sans text-xs font-bold text-[#071638]">
              {row.label}
            </span>
            <button
              type="button"
              role="switch"
              disabled={!hasContent}
              aria-checked={checked}
              aria-label={`${checked ? "Remove" : "Add"} ${row.label}`}
              onClick={() => onToggleOption(row.key)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                checked ? "bg-[#FF087A]" : "bg-[#071638]/20"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-200 ${
                  checked ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}
