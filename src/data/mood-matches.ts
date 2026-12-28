export type MoodId =
  | "happy"
  | "romantic"
  | "stressed"
  | "adventurous"
  | "chill"
  | "excited";

export interface MoodMatch {
  id: MoodId;
  moodLabel: string;
  flavourSlug: string;
  flavourName: string;
  flavourAccent: string;
  scoopImage: string;
  personalityMessage: string;
  themeBg: string;
  accentColor: string;
  cardGradientFrom: string;
  cardGradientTo: string;
  underlinePath: string;
}

/**
 * Six mood-to-flavour matches aligned with Phase 06 specification.
 * Entertainment-based creative copy only (no medical/psychological claims).
 */
export const MOOD_MATCHES: MoodMatch[] = [
  {
    id: "happy",
    moodLabel: "Happy",
    flavourSlug: "cotton-candy",
    flavourName: "Cotton Candy",
    flavourAccent: "Cotton Candy.",
    scoopImage: "/assets/signature/scoops/Cotton-Candy-Scoop.webp",
    personalityMessage:
      "You bring colour, laughter and a little unexpected sweetness wherever you go.",
    themeBg:
      "radial-gradient(circle at 52% 45%, #FFF2FA 0%, #EEE6FF 55%, #DFD5FF 100%)",
    accentColor: "#FF087A",
    cardGradientFrom: "#BEE9FF",
    cardGradientTo: "#FFD5EC",
    underlinePath: "M4 15C58 5 148 4 216 11",
  },
  {
    id: "romantic",
    moodLabel: "Romantic",
    flavourSlug: "very-berry-strawberry",
    flavourName: "Very Berry Strawberry",
    flavourAccent: "Very Berry.",
    scoopImage: "/assets/signature/scoops/Very-Berry-Strawberry-Scoop.webp",
    personalityMessage:
      "Warm-hearted and effortless—you turn ordinary afternoons into moments worth keeping.",
    themeBg:
      "radial-gradient(circle at 52% 45%, #FFF3F7 0%, #FFE0EC 56%, #FFD0E3 100%)",
    accentColor: "#E01B6D",
    cardGradientFrom: "#FFD5E6",
    cardGradientTo: "#FFB3CE",
    underlinePath: "M6 14C66 4 154 6 214 10",
  },
  {
    id: "stressed",
    moodLabel: "Stressed",
    flavourSlug: "mississippi-mud",
    flavourName: "Mississippi Mud",
    flavourAccent: "Mississippi Mud.",
    scoopImage: "/assets/signature/scoops/Mississippi-Mud-Scoop.webp",
    personalityMessage:
      "Pause the noise—you deserve thick fudge ribbons, warm brownie bites and zero rush.",
    themeBg:
      "radial-gradient(circle at 52% 45%, #FFF5E7 0%, #F4DFCE 56%, #EAD0BB 100%)",
    accentColor: "#C84B1D",
    cardGradientFrom: "#F5DEC9",
    cardGradientTo: "#E2B996",
    underlinePath: "M4 12C54 16 146 3 216 12",
  },
  {
    id: "adventurous",
    moodLabel: "Adventurous",
    flavourSlug: "mango",
    flavourName: "Mango",
    flavourAccent: "Mango.",
    scoopImage: "/assets/signature/scoops/Mango-Scoop.webp",
    personalityMessage:
      "Bold, sunlit and always up for the scenic route—your energy lights up the whole table.",
    themeBg:
      "radial-gradient(circle at 52% 45%, #FFF8E6 0%, #FFE9BF 56%, #FFD999 100%)",
    accentColor: "#E66A00",
    cardGradientFrom: "#FFE89E",
    cardGradientTo: "#FFC478",
    underlinePath: "M5 13C62 4 150 4 215 13",
  },
  {
    id: "chill",
    moodLabel: "Chill",
    flavourSlug: "mint-chocolate-chip",
    flavourName: "Mint Chocolate Chip",
    flavourAccent: "Mint Chip.",
    scoopImage: "/assets/signature/scoops/Mint-Chocolate-Chip-Scoop.webp",
    personalityMessage:
      "Cool-headed with crisp taste—you keep things breezy while everyone else is overthinking.",
    themeBg:
      "radial-gradient(circle at 52% 45%, #F2FFF8 0%, #D9F7E8 56%, #C5EEDB 100%)",
    accentColor: "#0F8A62",
    cardGradientFrom: "#D2F7E7",
    cardGradientTo: "#B0E8D2",
    underlinePath: "M6 14C64 5 148 5 214 12",
  },
  {
    id: "excited",
    moodLabel: "Excited",
    flavourSlug: "cookies-and-cream",
    flavourName: "Cookies & Cream",
    flavourAccent: "Cookies & Cream.",
    scoopImage: "/assets/signature/scoops/Cookies-and-Cream-Scoop.webp",
    personalityMessage:
      "Pure spark and crunch—you make every celebration feel like the main event.",
    themeBg:
      "radial-gradient(circle at 52% 45%, #FFF9F0 0%, #EEE6FF 56%, #E0D5FA 100%)",
    accentColor: "#FF087A",
    cardGradientFrom: "#FFF5E7",
    cardGradientTo: "#E2D5FC",
    underlinePath: "M4 13C56 6 148 12 216 7",
  },
];

export const MOOD_BY_ID = new Map<MoodId, MoodMatch>(
  MOOD_MATCHES.map((m) => [m.id, m])
);
