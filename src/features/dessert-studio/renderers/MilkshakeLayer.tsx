import { type RefObject } from "react";
import {
  LAYERED_BASE_URLS,
  type MilkshakeFlavourId,
} from "@/data/dessert-customizer";
import { type LayeredBaseProfile } from "@/features/dessert-studio/config/layeredConfig";

interface MilkshakeLayerProps {
  profile: LayeredBaseProfile;
  baseLabel: string;
  hasContent: boolean;
  milkshakeShake: MilkshakeFlavourId;
  showMilkshakeCream: boolean;
  showStraw: boolean;
  strawRef: RefObject<HTMLImageElement | null>;
}

export function MilkshakeLayer({
  profile,
  baseLabel,
  hasContent,
  milkshakeShake,
  showMilkshakeCream,
  showStraw,
  strawRef,
}: MilkshakeLayerProps) {
  return (
    <>
      {/* Empty Glass */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LAYERED_BASE_URLS.Milkshake_Classic}
        alt={baseLabel}
        decoding="sync"
        draggable={false}
        style={{
          left: `${profile.baseBox.left}%`,
          top: `${profile.baseBox.top}%`,
          width: `${profile.baseBox.width}%`,
        }}
        className={`pointer-events-none absolute z-[10] h-auto transition-opacity duration-200 ease-out ${
          hasContent ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Complete Filled Milkshake Glasses (200ms opacity crossfade, identical alignment) */}
      {(["strawberry", "chocolate", "vanilla"] as const).map((shakeId) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          key={shakeId}
          src={`/assets/dessert-studio/layered/shake-${shakeId}.webp`}
          alt={`${shakeId} milkshake`}
          decoding="sync"
          draggable={false}
          style={{
            left: `${profile.baseBox.left}%`,
            top: `${profile.baseBox.top}%`,
            width: `${profile.baseBox.width}%`,
          }}
          className={`pointer-events-none absolute z-[12] h-auto transition-opacity duration-200 ease-out ${
            milkshakeShake === shakeId ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Optional Flavour-Matched Whipped Cream (12% narrower, glass-centered, embedded behind front rim, 200ms fade) */}
      <div
        aria-hidden={!showMilkshakeCream}
        style={{
          left: "27.5%",
          top: "1%",
          width: "43%",
          aspectRatio: "724 / 546",
          clipPath:
            "polygon(0 0, 100% 0, 100% 85%, 78% 92%, 50% 95%, 22% 92%, 0 85%)",
        }}
        className={`pointer-events-none absolute z-[15] transition-opacity duration-200 ease-out ${
          showMilkshakeCream ? "opacity-100" : "opacity-0"
        }`}
      >
        {(["strawberry", "chocolate", "vanilla"] as const).map((shakeId) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={`cream-${shakeId}`}
            src={`/assets/dessert-studio/layered/${shakeId}-cream.webp`}
            alt={milkshakeShake === shakeId ? `${shakeId} whipped cream` : ""}
            decoding="sync"
            draggable={false}
            className={`pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-[0_6px_8px_rgba(40,12,8,0.26)] transition-opacity duration-200 ease-out ${
              milkshakeShake === shakeId ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Curved Front Glass Rim Lip (embeds bottom of whipped cream naturally inside glass) */}
      {showMilkshakeCream && milkshakeShake !== "empty" && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`/assets/dessert-studio/layered/shake-${milkshakeShake}.webp`}
          alt=""
          aria-hidden="true"
          decoding="sync"
          draggable={false}
          style={{
            left: `${profile.baseBox.left}%`,
            top: `${profile.baseBox.top}%`,
            width: `${profile.baseBox.width}%`,
            clipPath:
              "polygon(13% 14%, 25% 17%, 50% 18.5%, 75% 17%, 87% 14%, 86% 20%, 75% 22%, 50% 23.5%, 25% 22%, 14% 20%)",
          }}
          className="pointer-events-none absolute z-[16] h-auto"
        />
      )}

      {/* Optional Photorealistic Pink Straw (Dedicated Rotation Wrapper, 15deg Right, Behind Cream) */}
      {showStraw && (
        <div
          style={{
            left: "56%",
            top: showMilkshakeCream ? "-5%" : "1%",
            width: "2.8%",
            zIndex: showMilkshakeCream ? 14 : 11,
            transformOrigin: "bottom center",
            transform: "rotate(15deg)",
          }}
          className="pointer-events-none absolute"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={strawRef}
            src="/assets/dessert-studio/layered/pink-straw.webp"
            alt="Pink striped straw"
            decoding="sync"
            draggable={false}
            style={{
              clipPath: "inset(0 0 44% 0)",
            }}
            className="h-auto w-full drop-shadow-[0_3px_5px_rgba(24,8,4,0.24)]"
          />
        </div>
      )}
    </>
  );
}
