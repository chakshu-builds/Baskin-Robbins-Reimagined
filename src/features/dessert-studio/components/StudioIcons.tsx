import { type DessertCategoryItem } from "@/data/dessert-categories";
import { type BaseId } from "@/data/dessert-customizer";

export type AccordionGroupId = "flavours" | "sauce" | "toppings" | "extras";

export const BASE_THUMB_ORDER: {
  id: DessertCategoryItem["id"];
  shortLabel: string;
  thumbBaseId: BaseId;
}[] = [
  { id: "cones", shortLabel: "Cone", thumbBaseId: "Cone_Classic" },
  { id: "cups", shortLabel: "Cup", thumbBaseId: "Cup_Medium" },
  { id: "sundaes", shortLabel: "Sundae", thumbBaseId: "Sundae_Phase04" },
  { id: "waffle-bowls", shortLabel: "Waffle Bowl", thumbBaseId: "WaffleBowl" },
  { id: "milkshakes", shortLabel: "Milkshake", thumbBaseId: "Milkshake_Classic" },
];

export function AccordionIcon({ group }: { group: AccordionGroupId }) {
  if (group === "flavours") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a6 6 0 0 0-6 6c0 1.2.4 2.3 1 3.2A2.5 2.5 0 0 0 9.5 16h5a2.5 2.5 0 0 0 2.5-3.8c.6-.9 1-2 1-3.2a6 6 0 0 0-6-6Z" />
        <path d="M8.5 16 12 21l3.5-5" />
      </svg>
    );
  }
  if (group === "sauce") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11Z" />
      </svg>
    );
  }
  if (group === "toppings") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="9" r="2" />
        <circle cx="12" cy="15" r="2" />
        <path d="m5 17 2-2M17 17l2-2" />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="10" cy="15" r="5" />
      <path d="M11 10c1-4 4-6 8-7" />
    </svg>
  );
}
