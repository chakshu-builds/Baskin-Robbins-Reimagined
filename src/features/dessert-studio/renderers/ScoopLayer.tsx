import { type MutableRefObject } from "react";
import { type DessertCategoryItem } from "@/data/dessert-categories";
import { type LayeredBaseProfile } from "@/features/dessert-studio/config/layeredConfig";
import { type LayeredScoopItem } from "@/features/dessert-studio/renderers/LayeredDessertRenderer";

interface ScoopLayerProps {
  categoryId: DessertCategoryItem["id"];
  profile: LayeredBaseProfile;
  scoops: LayeredScoopItem[];
  layout: Array<[number, number, number]>;
  isSundae: boolean;
  prefersReduced: boolean;
  showSauce: boolean;
  sauceUrl?: string;
  scoopRefs: MutableRefObject<(HTMLDivElement | null)[]>;
  sauceRefs: MutableRefObject<(HTMLImageElement | null)[]>;
}

export function ScoopLayer({
  categoryId,
  profile,
  scoops,
  layout,
  isSundae,
  prefersReduced,
  showSauce,
  sauceUrl,
  scoopRefs,
  sauceRefs,
}: ScoopLayerProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={
        profile.scoopContainerClipPath
          ? { clipPath: profile.scoopContainerClipPath }
          : undefined
      }
    >
      {scoops.map((scoop, idx) => {
        const coords = layout[idx];
        if (!coords) return null;
        const [left, top, width] = coords;
        return (
          <div
            key={`${categoryId}-slot-${idx}`}
            ref={(el) => {
              scoopRefs.current[idx] = el;
            }}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              zIndex: idx === 2 ? 15 : 10 + idx,
              transition: prefersReduced
                ? "none"
                : "left 340ms cubic-bezier(0.22,1,0.36,1), top 340ms cubic-bezier(0.22,1,0.36,1), width 340ms cubic-bezier(0.22,1,0.36,1)",
            }}
            className="absolute will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={scoop.imageUrl}
              alt={`${scoop.name} scoop`}
              decoding="sync"
              draggable={false}
              style={
                isSundae && idx < 2
                  ? {
                      WebkitMaskImage:
                        "linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.5) 88%, transparent 100%)",
                      maskImage:
                        "linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.5) 88%, transparent 100%)",
                    }
                  : undefined
              }
              className={`h-auto w-full ${
                isSundae
                  ? idx === 2
                    ? "drop-shadow-[0_10px_10px_rgba(42,14,6,0.38)]"
                    : idx === 1
                      ? "drop-shadow-[-4px_6px_8px_rgba(42,14,6,0.3)]"
                      : "drop-shadow-[0_6px_8px_rgba(42,14,6,0.32)]"
                  : "drop-shadow-[0_4px_4px_rgba(64,18,9,0.22)]"
              }`}
            />

            {/* Sauce anchored to each scoop dome */}
            {showSauce && sauceUrl && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                ref={(el) => {
                  sauceRefs.current[idx] = el;
                }}
                src={sauceUrl}
                alt=""
                aria-hidden="true"
                decoding="sync"
                draggable={false}
                style={{
                  left: "3%",
                  top: 0,
                  width: "94%",
                  transform: "scaleY(0.68)",
                  transformOrigin: "top",
                }}
                className="pointer-events-none absolute z-10 h-auto"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
