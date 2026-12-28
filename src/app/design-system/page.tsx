import type { Metadata } from "next";
import { DesignSystemPreview } from "@/components/design-system/DesignSystemPreview";

export const metadata: Metadata = {
  title: "Design System Preview | Baskin Robbins Phase 01",
  description:
    "Internal Phase 01 design system preview showcasing colour tokens, fluid typography, buttons, motion primitives, and responsive layout.",
};

export default function DesignSystemPage() {
  return <DesignSystemPreview />;
}
