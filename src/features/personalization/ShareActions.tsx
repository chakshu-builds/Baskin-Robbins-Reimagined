"use client";

import { useState } from "react";
import { Download, Share2 } from "lucide-react";
import { type MoodMatch } from "@/data/mood-matches";
import { useCardExport } from "@/hooks/useCardExport";

interface ShareActionsProps {
  mood: MoodMatch;
  visitorName: string;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Download & Web Share API actions for the personalized 1080×1350 PNG card.
 * Never shares automatically; falls back cleanly to download when Web Share is unsupported.
 */
export function ShareActions({ mood, visitorName }: ShareActionsProps) {
  const { isExporting, renderCardBlob } = useCardExport();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const safeSlug = mood.flavourSlug;
  const filename = `baskin-robbins-${safeSlug}-match.png`;

  const handleDownload = async () => {
    setStatusMessage(null);
    const blob = await renderCardBlob(mood, visitorName);
    if (!blob) {
      setStatusMessage("Unable to generate card right now.");
      return;
    }
    triggerBlobDownload(blob, filename);
    setStatusMessage("Card downloaded!");
  };

  const handleShare = async () => {
    setStatusMessage(null);
    const blob = await renderCardBlob(mood, visitorName);
    if (!blob) {
      setStatusMessage("Unable to prepare card.");
      return;
    }

    const file = new File([blob], filename, { type: "image/png" });
    const shareData: ShareData = {
      title: `My Baskin Robbins Flavour Match: ${mood.flavourName}`,
      text: `${visitorName.trim() || "I"} matched with ${mood.flavourName} for a ${mood.moodLabel} mood!`,
      files: [file],
    };

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [file] })
    ) {
      try {
        await navigator.share(shareData);
        setStatusMessage("Shared!");
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    triggerBlobDownload(blob, filename);
    setStatusMessage("Share unavailable here — card downloaded instead.");
  };

  return (
    <div className="mt-4 flex flex-col items-center gap-2">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => void handleDownload()}
          disabled={isExporting}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-white px-5 font-sans text-sm font-bold text-[#071638] shadow-sm transition-all hover:bg-[#FFF5E7] disabled:opacity-55"
        >
          <Download className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
          <span>{isExporting ? "Preparing…" : "Download my card"}</span>
        </button>

        <button
          type="button"
          onClick={() => void handleShare()}
          disabled={isExporting}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#071638]/20 bg-white/75 px-5 font-sans text-sm font-bold text-[#071638] transition-colors hover:border-[#FF087A] hover:text-[#FF087A] disabled:opacity-55"
        >
          <Share2 className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          <span>Share my match</span>
        </button>
      </div>

      {statusMessage && (
        <p
          role="status"
          aria-live="polite"
          className="font-sans text-xs font-semibold text-[#071638]/75"
        >
          {statusMessage}
        </p>
      )}
    </div>
  );
}
