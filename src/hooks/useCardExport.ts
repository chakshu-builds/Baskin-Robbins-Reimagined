"use client";

import { useCallback, useState } from "react";
import { type MoodMatch } from "@/data/mood-matches";
import {
  CHARACTER_ARM_PATHS,
  CHARACTER_DECORATION_PATHS,
  CHARACTER_EYE_SPECS,
  getCharacterMouthPaths,
  type VectorCircleSpec,
  type VectorPathSpec,
} from "@/features/personalization/character-paths";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = async () => {
      if (typeof img.decode === "function") {
        try {
          await img.decode();
        } catch {
          // Proceed if onload already succeeded
        }
      }
      resolve(img);
    };
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

function drawVectorPath(ctx: CanvasRenderingContext2D, spec: VectorPathSpec) {
  const path = new Path2D(spec.d);
  if (spec.fill && spec.fill !== "none") {
    ctx.save();
    if (typeof spec.fillOpacity === "number") {
      ctx.globalAlpha *= spec.fillOpacity;
    }
    ctx.fillStyle = spec.fill;
    ctx.fill(path);
    ctx.restore();
  }
  if (spec.stroke && spec.strokeWidth) {
    ctx.strokeStyle = spec.stroke;
    ctx.lineWidth = spec.strokeWidth;
    ctx.lineCap = spec.strokeLinecap ?? "butt";
    ctx.lineJoin = spec.strokeLinejoin ?? "miter";
    ctx.stroke(path);
  }
}

function drawVectorCircle(ctx: CanvasRenderingContext2D, spec: VectorCircleSpec) {
  ctx.beginPath();
  ctx.arc(spec.cx, spec.cy, spec.r, 0, Math.PI * 2);
  if (spec.fill && spec.fill !== "none") {
    ctx.fillStyle = spec.fill;
    ctx.fill();
  }
  if (spec.stroke && spec.strokeWidth) {
    ctx.strokeStyle = spec.stroke;
    ctx.lineWidth = spec.strokeWidth;
    ctx.stroke();
  }
}

function drawNormalizedFaceAndDecorations(
  ctx: CanvasRenderingContext2D,
  moodId: MoodMatch["id"],
  cx: number,
  cy: number,
  scoopSize: number
) {
  // 1. Decorations (-inset-[10%] => 1.2x scoopSize)
  const decoSize = scoopSize * 1.2;
  const decoScale = decoSize / 240;
  ctx.save();
  ctx.translate(cx - decoSize / 2, cy - decoSize / 2);
  ctx.scale(decoScale, decoScale);
  for (const p of CHARACTER_DECORATION_PATHS[moodId]) {
    drawVectorPath(ctx, p);
  }
  ctx.restore();

  // 2. Arms, Cheeks, Eyes, Pupils, Mouth (1.0x scoopSize)
  const s = scoopSize / 240;
  ctx.save();
  ctx.translate(cx - scoopSize / 2, cy - scoopSize / 2);
  ctx.scale(s, s);

  const arms = CHARACTER_ARM_PATHS[moodId];
  if (arms) {
    for (const p of arms.paths) drawVectorPath(ctx, p);
    for (const c of arms.circles ?? []) drawVectorCircle(ctx, c);
  }

  if (moodId === "happy" || moodId === "romantic" || moodId === "excited") {
    ctx.save();
    ctx.fillStyle = "rgba(255, 8, 122, 0.34)";
    ctx.beginPath();
    ctx.ellipse(72, 134, 11, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(168, 134, 11, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const eyes = CHARACTER_EYE_SPECS[moodId];
  for (const p of eyes.paths ?? []) drawVectorPath(ctx, p);
  for (const c of eyes.circles ?? []) drawVectorCircle(ctx, c);
  for (const c of eyes.pupils ?? []) drawVectorCircle(ctx, c);

  for (const p of getCharacterMouthPaths(moodId)) {
    drawVectorPath(ctx, p);
  }

  ctx.restore();
}

/**
 * Generates a 1080×1350 collectible PNG card entirely client-side,
 * waiting for fonts and images to decode before exporting.
 */
export function useCardExport() {
  const [isExporting, setIsExporting] = useState(false);

  const renderCardBlob = useCallback(
    async (mood: MoodMatch, visitorName: string): Promise<Blob | null> => {
      setIsExporting(true);
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }

        const [scoopImg, logoImg] = await Promise.all([
          loadImage(mood.scoopImage),
          loadImage("/assets/brand/BR-India.webp"),
        ]);

        const canvas = document.createElement("canvas");
        canvas.width = 1080;
        canvas.height = 1350;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        // 1. Background Gradient + Radial Glow
        const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
        grad.addColorStop(0, mood.cardGradientFrom);
        grad.addColorStop(1, mood.cardGradientTo);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1080, 1350);

        const radial = ctx.createRadialGradient(540, 740, 60, 540, 740, 520);
        radial.addColorStop(0, "rgba(255, 255, 255, 0.72)");
        radial.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, 1080, 1350);

        // Inner White Border matching live card
        ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
        ctx.lineWidth = 16;
        drawRoundedRect(ctx, 28, 28, 1024, 1294, 48);
        ctx.stroke();

        // 2. Top BR Logo Pill
        ctx.fillStyle = "#FFF5E7";
        drawRoundedRect(ctx, 380, 84, 320, 76, 38);
        ctx.fill();
        const logoH = 42;
        const logoW = (logoImg.width / logoImg.height) * logoH;
        ctx.drawImage(logoImg, 540 - logoW / 2, 122 - logoH / 2, logoW, logoH);

        // 3. Adaptive Name + Mood Title
        const cleanName = visitorName.trim() || "Friend";
        const possessive = /s$/i.test(cleanName)
          ? `${cleanName}’`
          : `${cleanName}’s`;
        const line1 = possessive.toLocaleUpperCase();

        ctx.textAlign = "center";
        ctx.fillStyle = "#071638";

        let nameSize = 72;
        ctx.font = `700 ${nameSize}px "Fredoka", "DM Sans", sans-serif`;
        while (ctx.measureText(line1).width > 900 && nameSize > 34) {
          nameSize -= 4;
          ctx.font = `700 ${nameSize}px "Fredoka", "DM Sans", sans-serif`;
        }
        ctx.fillText(line1, 540, 260);

        ctx.fillStyle = mood.accentColor;
        ctx.font = `700 120px "Caveat", cursive`;
        ctx.fillText(`${mood.moodLabel} Scoop!`, 540, 382);

        // 4. Soft Scoop Shadow + Photographic Scoop + Normalized SVG Face/Decorations
        const shadowGrad = ctx.createRadialGradient(540, 1020, 20, 540, 1020, 230);
        shadowGrad.addColorStop(0, "rgba(7, 22, 56, 0.25)");
        shadowGrad.addColorStop(1, "rgba(7, 22, 56, 0)");
        ctx.fillStyle = shadowGrad;
        ctx.beginPath();
        ctx.ellipse(540, 1020, 220, 34, 0, 0, Math.PI * 2);
        ctx.fill();

        const scoopSize = 480;
        const scoopY = 515;
        ctx.drawImage(
          scoopImg,
          540 - scoopSize / 2,
          scoopY,
          scoopSize,
          scoopSize
        );
        drawNormalizedFaceAndDecorations(
          ctx,
          mood.id,
          540,
          scoopY + scoopSize / 2,
          scoopSize
        );

        // 5. Flavour Name Footer (matching live PersonalisedCard)
        ctx.fillStyle = "#071638";
        let flavourSize = 72;
        ctx.font = `700 ${flavourSize}px "Fredoka", "DM Sans", sans-serif`;
        while (ctx.measureText(mood.flavourName).width > 900 && flavourSize > 42) {
          flavourSize -= 4;
          ctx.font = `700 ${flavourSize}px "Fredoka", "DM Sans", sans-serif`;
        }
        ctx.fillText(mood.flavourName, 540, 1170);

        ctx.fillStyle = "rgba(7, 22, 56, 0.65)";
        ctx.font = `600 26px "DM Sans", sans-serif`;
        ctx.fillText("FIND YOUR FLAVOUR", 540, 1236);

        return await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((blob) => resolve(blob), "image/png")
        );
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  return { isExporting, renderCardBlob };
}
