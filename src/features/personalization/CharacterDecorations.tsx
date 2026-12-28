import { type MoodId } from "@/data/mood-matches";
import { CHARACTER_DECORATION_PATHS } from "@/features/personalization/character-paths";

interface CharacterDecorationsProps {
  moodId: MoodId;
  active?: boolean;
}

/**
 * Hand-drawn SVG accent marks around each ice cream character.
 */
export function CharacterDecorations({
  moodId,
  active = false,
}: CharacterDecorationsProps) {
  const opacityClass = active
    ? "opacity-100 scale-105"
    : "opacity-80 group-hover:opacity-100 group-hover:scale-105";

  const paths = CHARACTER_DECORATION_PATHS[moodId];

  return (
    <svg
      aria-hidden="true"
      data-char-decor
      viewBox="0 0 240 240"
      fill="none"
      className={`pointer-events-none absolute -inset-[10%] h-[120%] w-[120%] transition-all duration-300 ${opacityClass}`}
    >
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill={p.fill ?? "none"}
          fillOpacity={p.fillOpacity}
          stroke={p.stroke}
          strokeWidth={p.strokeWidth}
          strokeLinecap={p.strokeLinecap}
          strokeLinejoin={p.strokeLinejoin}
        />
      ))}
    </svg>
  );
}
