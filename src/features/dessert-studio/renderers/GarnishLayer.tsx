import { type RefObject } from "react";

interface GarnishLayerProps {
  showWafer: boolean;
  showCherry: boolean;
  isMilkshake: boolean;
  showMilkshakeCream: boolean;
  waferPos: { left: string; top: string; rot: number };
  cherryPos: { left: string; top: string };
  waferRef: RefObject<HTMLImageElement | null>;
  cherryRef: RefObject<HTMLImageElement | null>;
}

export function GarnishLayer({
  showWafer,
  showCherry,
  isMilkshake,
  showMilkshakeCream,
  waferPos,
  cherryPos,
  waferRef,
  cherryRef,
}: GarnishLayerProps) {
  return (
    <>
      {/* Layer 5: Photorealistic Chocolate Wafer (Dedicated Rotation Wrapper, Behind Cream/Scoop) */}
      {showWafer && (
        <div
          style={{
            left: waferPos.left,
            top: waferPos.top,
            width: "4.5%",
            zIndex: isMilkshake ? (showMilkshakeCream ? 14 : 11) : 9,
            transformOrigin: "bottom center",
            transform: `rotate(${waferPos.rot}deg)`,
          }}
          className="pointer-events-none absolute"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={waferRef}
            src="/assets/dessert-studio/layered/chocolate-wafer.webp"
            alt="Rolled chocolate wafer"
            decoding="sync"
            draggable={false}
            style={{
              clipPath: isMilkshake ? "inset(0 0 22% 0)" : "inset(0 0 42% 0)",
            }}
            className="h-auto w-full drop-shadow-[0_4px_6px_rgba(7,22,56,0.24)]"
          />
        </div>
      )}

      {/* Layer 7: Cherry Directly on Uppermost Scoop / Cream Peak (with contact shadow) */}
      {showCherry && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          ref={cherryRef}
          src="/studio/ingredients/cherry.webp"
          alt="Maraschino cherry"
          decoding="sync"
          draggable={false}
          style={{
            left: cherryPos.left,
            top: cherryPos.top,
            width: "11%",
          }}
          className="pointer-events-none absolute z-[28] h-auto drop-shadow-[0_4px_5px_rgba(24,8,4,0.38)]"
        />
      )}
    </>
  );
}
