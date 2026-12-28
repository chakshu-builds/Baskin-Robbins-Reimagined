"use client";

import Image from "next/image";
import { type MoodMatch } from "@/data/mood-matches";
import { ScoopCharacter } from "@/features/personalization/ScoopCharacter";

interface PersonalisedCardProps {
  mood: MoodMatch;
  visitorName: string;
}

/**
 * Collectible shareable flavour card preview (matches 1080×1350 PNG export).
 */
export function PersonalisedCard({ mood, visitorName }: PersonalisedCardProps) {
  const cleanName = visitorName.trim() || "Friend";
  const possessive = /s$/i.test(cleanName) ? `${cleanName}’` : `${cleanName}’s`;
  const isLongName = cleanName.length > 13;

  return (
    <div
      className="relative mx-auto flex aspect-[4/5] w-full max-w-[320px] flex-col items-center justify-between overflow-hidden rounded-[28px] border-[5px] border-white p-5 text-center shadow-[0_22px_48px_rgba(7,22,56,0.16)]"
      style={{
        background: `linear-gradient(155deg, ${mood.cardGradientFrom} 0%, ${mood.cardGradientTo} 100%)`,
      }}
    >
      {/* Top BR Logo Pill */}
      <div className="inline-flex items-center justify-center rounded-full bg-[#FFF5E7] px-4 py-1.5 shadow-sm">
        <Image
          src="/assets/brand/BR-India.webp"
          alt="Baskin Robbins"
          width={3393}
          height={579}
          sizes="104px"
          className="h-4 w-auto object-contain"
        />
      </div>

      {/* Adaptive Name + Mood Header */}
      <div className="mt-1 w-full">
        <p
          className={`font-display font-bold uppercase leading-tight tracking-tight text-[#071638] break-words ${
            isLongName ? "text-[17px]" : "text-[21px]"
          }`}
        >
          {possessive}
        </p>
        <p
          className="font-script text-[36px] font-bold leading-[0.92]"
          style={{ color: mood.accentColor }}
        >
          {mood.moodLabel} Scoop!
        </p>
      </div>

      {/* Character Scoop */}
      <div className="my-2 w-[56%] max-w-[170px] pt-2">
        <ScoopCharacter mood={mood} isInView selected />
      </div>

      {/* Flavour Footer */}
      <div>
        <p className="font-display text-[22px] font-bold leading-tight text-[#071638]">
          {mood.flavourName}
        </p>
        <p className="mt-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#071638]/65">
          FIND YOUR FLAVOUR
        </p>
      </div>
    </div>
  );
}
