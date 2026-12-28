import { type SundaeExtraToppingKey } from "@/data/dessert-customizer";
import { getDistributedToppingPieces } from "@/features/dessert-studio/config/layeredConfig";

interface ToppingLayerProps {
  activeToppings: Array<{ key: SundaeExtraToppingKey; label: string; url: string }>;
  scoopLayout: Array<[number, number, number]>;
  isCone: boolean;
  isMilkshake: boolean;
}

export function ToppingLayer({
  activeToppings,
  scoopLayout,
  isCone,
  isMilkshake,
}: ToppingLayerProps) {
  if (activeToppings.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[27]"
    >
      {activeToppings.flatMap((t) =>
        getDistributedToppingPieces(
          t.key,
          activeToppings.length,
          scoopLayout,
          isCone,
          isMilkshake
        ).map((piece) =>
          piece.sprinkleColor ? (
            <div
              key={piece.id}
              style={{
                left: `${piece.left}%`,
                top: `${piece.top}%`,
                width: `${piece.width}%`,
                height: `${piece.width * 0.34}%`,
                transform: `translate(-50%, -50%) rotate(${piece.rot}deg)`,
              }}
              className="pointer-events-none absolute"
            >
              <div
                data-topping-piece={t.key}
                style={{
                  background: `linear-gradient(180deg, rgba(255,255,255,0.65) 0%, ${piece.sprinkleColor.hi} 18%, ${piece.sprinkleColor.body} 62%, rgba(0,0,0,0.28) 100%)`,
                  boxShadow:
                    "inset 0 0.5px 0.8px rgba(255,255,255,0.6), 0 1.5px 2px rgba(28, 10, 4, 0.45)",
                }}
                className="h-full w-full rounded-full"
              />
            </div>
          ) : (
            <div
              key={piece.id}
              style={{
                left: `${piece.left}%`,
                top: `${piece.top}%`,
                width: `${piece.width}%`,
                transform: `translate(-50%, -50%) rotate(${piece.rot}deg)`,
              }}
              className="pointer-events-none absolute aspect-square"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-topping-piece={t.key}
                src={piece.src}
                alt=""
                decoding="sync"
                draggable={false}
                style={{
                  filter: "drop-shadow(0 2px 2px rgba(34, 12, 4, 0.38))",
                }}
                className="h-full w-full object-contain"
              />
            </div>
          )
        )
      )}
    </div>
  );
}
