import { type MoodId } from "@/data/mood-matches";
import {
  CHARACTER_ARM_PATHS,
  CHARACTER_EYE_SPECS,
  getCharacterMouthPaths,
  type VectorCircleSpec,
  type VectorPathSpec,
} from "@/features/personalization/character-paths";

interface CharacterFaceProps {
  moodId: MoodId;
  eyeGroupRef: React.RefObject<SVGGElement | null>;
  pupilGroupRef: React.RefObject<SVGGElement | null>;
  isTyping?: boolean;
  hasError?: boolean;
}

function renderPath(p: VectorPathSpec, key: string) {
  return (
    <path
      key={key}
      d={p.d}
      fill={p.fill ?? "none"}
      fillOpacity={p.fillOpacity}
      stroke={p.stroke}
      strokeWidth={p.strokeWidth}
      strokeLinecap={p.strokeLinecap}
      strokeLinejoin={p.strokeLinejoin}
    />
  );
}

function renderCircle(c: VectorCircleSpec, key: string) {
  return (
    <circle
      key={key}
      cx={c.cx}
      cy={c.cy}
      r={c.r}
      fill={c.fill ?? "none"}
      stroke={c.stroke}
      strokeWidth={c.strokeWidth}
    />
  );
}

/**
 * Independent SVG facial layer overlaid on photographic Phase 03 scoops.
 * Uses normalized shared path specs for cohesive character family and 1:1 PNG export.
 */
export function CharacterFace({
  moodId,
  eyeGroupRef,
  pupilGroupRef,
  isTyping = false,
  hasError = false,
}: CharacterFaceProps) {
  const arms = CHARACTER_ARM_PATHS[moodId];
  const eyes = CHARACTER_EYE_SPECS[moodId];
  const mouthPaths = getCharacterMouthPaths(moodId, { isTyping, hasError });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {arms && (
        <g data-char-arms style={{ transformOrigin: "120px 135px" }}>
          {arms.paths.map((p, i) => renderPath(p, `arm-p-${i}`))}
          {arms.circles?.map((c, i) => renderCircle(c, `arm-c-${i}`))}
        </g>
      )}

      {(moodId === "happy" || moodId === "romantic" || moodId === "excited") && (
        <>
          <ellipse cx="72" cy="134" rx="11" ry="6.5" fill="#FF087A" fillOpacity="0.34" />
          <ellipse cx="168" cy="134" rx="11" ry="6.5" fill="#FF087A" fillOpacity="0.34" />
        </>
      )}

      <g ref={eyeGroupRef}>
        {eyes.paths?.map((p, i) => renderPath(p, `eye-p-${i}`))}
        {eyes.circles?.map((c, i) => renderCircle(c, `eye-c-${i}`))}
        {eyes.pupils && (
          <g ref={pupilGroupRef}>
            {eyes.pupils.map((c, i) => renderCircle(c, `pupil-${i}`))}
          </g>
        )}
      </g>

      {mouthPaths.map((p, i) => renderPath(p, `mouth-${i}`))}
    </svg>
  );
}
