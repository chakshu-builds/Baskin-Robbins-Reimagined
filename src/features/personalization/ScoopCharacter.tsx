"use client";

import { useRef } from "react";
import Image from "next/image";
import { type MoodMatch } from "@/data/mood-matches";
import { useCharacterMotion } from "@/hooks/useCharacterMotion";
import { CharacterDecorations } from "@/features/personalization/CharacterDecorations";
import { CharacterFace } from "@/features/personalization/CharacterFace";

interface ScoopCharacterProps {
  mood: MoodMatch;
  index?: number;
  isInView?: boolean;
  selected?: boolean;
  showDecorations?: boolean;
  glanceRight?: boolean;
  isTyping?: boolean;
  hasError?: boolean;
  inCup?: boolean;
  className?: string;
}

/**
 * Reusable expressive ice cream character:
 * Photographic Phase 03 scoop + normalized SVG facial expression + decorative marks.
 */
export function ScoopCharacter({
  mood,
  index = 0,
  isInView = true,
  selected = false,
  showDecorations = true,
  glanceRight = false,
  isTyping = false,
  hasError = false,
  inCup = false,
  className = "",
}: ScoopCharacterProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const eyeGroupRef = useRef<SVGGElement | null>(null);
  const pupilGroupRef = useRef<SVGGElement | null>(null);

  useCharacterMotion({
    moodId: mood.id,
    rootRef,
    eyeGroupRef,
    pupilGroupRef,
    isInView,
    index,
    glanceRight,
    disableFloat: inCup,
  });

  return (
    <div
      ref={rootRef}
      className={`relative aspect-square w-full select-none will-change-transform ${className}`}
    >
      {showDecorations && (
        <CharacterDecorations moodId={mood.id} active={selected} />
      )}

      <div className="relative h-full w-full">
        <Image
          src={mood.scoopImage}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 767px) 150px, 280px"
          className={`object-contain ${
            inCup ? "" : "drop-shadow-[0_14px_22px_rgba(7,22,56,0.16)]"
          }`}
        />

        <CharacterFace
          moodId={mood.id}
          eyeGroupRef={eyeGroupRef}
          pupilGroupRef={pupilGroupRef}
          isTyping={isTyping}
          hasError={hasError}
        />
      </div>
    </div>
  );
}
