import { type RefObject } from "react";
import { type DessertCategoryItem } from "@/data/dessert-categories";
import {
  type BaseId,
  type MilkshakeFlavourId,
} from "@/data/dessert-customizer";
import {
  LayeredDessertRenderer,
  type LayeredScoopItem,
} from "@/features/dessert-studio/renderers/LayeredDessertRenderer";
import { type BaseCustomization } from "@/store/builder-store";

interface DessertPreviewProps {
  wrapRef: RefObject<HTMLDivElement | null>;
  categoryId: DessertCategoryItem["id"];
  baseId: BaseId;
  baseLabel: string;
  scoops: LayeredScoopItem[];
  customization: BaseCustomization;
  milkshakeShake: MilkshakeFlavourId;
}

export function DessertPreview({
  wrapRef,
  categoryId,
  baseId,
  baseLabel,
  scoops,
  customization,
  milkshakeShake,
}: DessertPreviewProps) {
  return (
    <div className="sticky top-[64px] z-20 order-2 -mx-4 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_80%_90%_at_50%_50%,#FFF7E4_0%,#E7F4D8_62%,#CEEABD_100%)] px-4 py-1 sm:-mx-5 sm:px-5 md:static md:z-auto md:mx-0 md:bg-none md:p-0 lg:sticky lg:top-[84px] [@media(max-height:520px)]:static">
      <div
        ref={wrapRef}
        className="relative h-[clamp(220px,35svh,290px)] w-full max-w-[360px] md:h-[440px] md:max-w-[460px] lg:h-[min(78svh,660px)] lg:max-w-none"
      >
        <LayeredDessertRenderer
          categoryId={categoryId}
          baseId={baseId}
          baseLabel={baseLabel}
          scoops={scoops}
          customization={customization}
          milkshakeShake={milkshakeShake}
        />
      </div>
    </div>
  );
}
