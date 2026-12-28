"use client";

import { useEffect, useRef, useState } from "react";
import { MOOD_BY_ID } from "@/data/mood-matches";
import { scrollToSection } from "@/data/navigation";
import { usePersonalizationStore } from "@/store/personalization-store";
import { MoodSelector } from "@/features/personalization/MoodSelector";
import { NameEntry } from "@/features/personalization/NameEntry";
import { FlavourReveal } from "@/features/personalization/FlavourReveal";

const DEFAULT_LAVENDER_BG =
  "radial-gradient(circle at 50% 42%, #F8F3FF 0%, #EEE6FF 58%, #DCCCF7 100%)";

/**
 * Section 05 — Find Your Flavour (Personalized Experience).
 * Single continuous interactive section containing Mood Selection,
 * Name Personalization, and Flavour Match Result without page reloads or modals.
 */
export function PersonalizationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  const stage = usePersonalizationStore((s) => s.stage);
  const selectedMoodId = usePersonalizationStore((s) => s.selectedMoodId);
  const visitorName = usePersonalizationStore((s) => s.visitorName);
  const selectMood = usePersonalizationStore((s) => s.selectMood);
  const setVisitorName = usePersonalizationStore((s) => s.setVisitorName);
  const goToStage = usePersonalizationStore((s) => s.goToStage);
  const resetAll = usePersonalizationStore((s) => s.resetAll);

  const prevStageRef = useRef(stage);
  const [returnedToMood, setReturnedToMood] = useState(false);

  useEffect(() => {
    if (prevStageRef.current !== stage) {
      setReturnedToMood(stage === "mood");
      prevStageRef.current = stage;
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        // If section start is obscured above or under the sticky header, scroll cleanly via Lenis
        if (rect.top < 72 || rect.top > window.innerHeight * 0.65) {
          scrollToSection("#find-your-flavour");
        }
      }
    }
  }, [stage]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setIsInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeMood = selectedMoodId ? MOOD_BY_ID.get(selectedMoodId) ?? null : null;

  const sectionBg =
    stage === "result" && activeMood ? activeMood.themeBg : DEFAULT_LAVENDER_BG;

  return (
    <section
      id="find-your-flavour"
      ref={sectionRef}
      aria-label="Find your flavour"
      className="relative isolate w-full overflow-x-clip text-[#071638] transition-[background] duration-700"
      style={{ background: sectionBg }}
    >
      {/* Screen-reader live stage announcement */}
      <div className="sr-only" aria-live="polite">
        {stage === "mood" && "Step 1: Pick your mood."}
        {stage === "name" &&
          `Step 2: Enter your name for ${activeMood?.moodLabel ?? "selected"} mood.`}
        {stage === "result" &&
          `Your flavour match is ${activeMood?.flavourName ?? ""}.`}
      </div>

      <div className="mx-auto flex min-h-[680px] w-full max-w-[1600px] items-center px-5 py-16 sm:px-[5vw] lg:min-h-[820px] lg:py-20">
        {stage === "mood" && (
          <MoodSelector
            selectedMoodId={selectedMoodId}
            isInView={isInView}
            shouldFocusHeading={returnedToMood}
            onSelectMood={selectMood}
            onContinue={() => {
              if (selectedMoodId) goToStage("name");
            }}
          />
        )}

        {stage === "name" && activeMood && (
          <NameEntry
            mood={activeMood}
            initialName={visitorName}
            isInView={isInView}
            onSubmitName={(cleanName) => {
              setVisitorName(cleanName);
              goToStage("result");
            }}
            onChangeMood={() => goToStage("mood")}
          />
        )}

        {stage === "result" && activeMood && (
          <FlavourReveal
            mood={activeMood}
            visitorName={visitorName}
            isInView={isInView}
            onEditName={() => goToStage("name")}
            onTryAgain={() => resetAll()}
          />
        )}
      </div>
    </section>
  );
}
