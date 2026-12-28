import { type MoodId } from "@/data/mood-matches";

export interface VectorPathSpec {
  d: string;
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt" | "square";
  strokeLinejoin?: "round" | "miter" | "bevel";
}

export interface VectorCircleSpec {
  cx: number;
  cy: number;
  r: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

/**
 * Normalized 240×240 viewBox paths shared by the live SVG character layers
 * and the 1080×1350 client-side PNG card exporter.
 */
export const CHARACTER_DECORATION_PATHS: Record<MoodId, VectorPathSpec[]> = {
  happy: [
    { d: "M98 28L92 8", stroke: "#FF087A", strokeWidth: 4.5, strokeLinecap: "round" },
    { d: "M120 24L120 4", stroke: "#FF087A", strokeWidth: 4.5, strokeLinecap: "round" },
    { d: "M142 28L148 8", stroke: "#FF087A", strokeWidth: 4.5, strokeLinecap: "round" },
    {
      d: "M28 74L32 62L36 74L48 78L36 82L32 94L28 82L16 78Z",
      stroke: "#FF087A",
      strokeWidth: 3,
      strokeLinejoin: "round",
    },
    {
      d: "M204 162C212 154 220 164 210 172C202 178 214 186 222 178",
      stroke: "#39A7FF",
      strokeWidth: 3.5,
      strokeLinecap: "round",
    },
  ],
  romantic: [
    {
      d: "M94 26C94 18 106 16 108 24C110 16 122 18 122 26C122 34 108 42 108 42C108 42 94 34 94 26Z",
      stroke: "#FF087A",
      strokeWidth: 3.5,
      strokeLinejoin: "round",
    },
    {
      d: "M134 14C134 8 144 6 146 12C148 6 158 8 158 14C158 21 146 28 146 28C146 28 134 21 134 14Z",
      stroke: "#FF087A",
      strokeWidth: 3.5,
      strokeLinejoin: "round",
    },
  ],
  stressed: [
    {
      d: "M104 20C96 10 116 4 128 12C140 20 118 32 108 24C98 16 124 8 136 18",
      stroke: "#071638",
      strokeWidth: 3.5,
      strokeLinecap: "round",
    },
    {
      d: "M188 74C188 74 198 88 194 96C190 102 182 100 182 94C182 86 188 74 188 74Z",
      fill: "#9BD4FF",
      stroke: "#071638",
      strokeWidth: 3,
      strokeLinejoin: "round",
    },
  ],
  adventurous: [
    { d: "M158 34L172 14", stroke: "#E66A00", strokeWidth: 4.5, strokeLinecap: "round" },
    { d: "M174 44L194 30", stroke: "#E66A00", strokeWidth: 4.5, strokeLinecap: "round" },
    { d: "M182 60L204 54", stroke: "#E66A00", strokeWidth: 4.5, strokeLinecap: "round" },
  ],
  chill: [
    {
      d: "M172 22C184 16 196 22 194 34C182 38 172 32 172 22Z",
      fill: "#92F1C7",
      stroke: "#071638",
      strokeWidth: 3,
      strokeLinejoin: "round",
    },
    { d: "M172 22L164 28", stroke: "#071638", strokeWidth: 3, strokeLinecap: "round" },
  ],
  excited: [
    { d: "M98 28L90 8", stroke: "#FF087A", strokeWidth: 4.5, strokeLinecap: "round" },
    { d: "M120 24L120 4", stroke: "#FF087A", strokeWidth: 4.5, strokeLinecap: "round" },
    { d: "M142 28L150 8", stroke: "#FF087A", strokeWidth: 4.5, strokeLinecap: "round" },
    {
      d: "M202 68L206 58L210 68L220 72L210 76L206 86L202 76L192 72Z",
      fill: "#FFD36A",
      stroke: "#071638",
      strokeWidth: 2.5,
      strokeLinejoin: "round",
    },
  ],
};

export const CHARACTER_ARM_PATHS: Partial<
  Record<MoodId, { paths: VectorPathSpec[]; circles?: VectorCircleSpec[] }>
> = {
  happy: {
    paths: [
      {
        d: "M44 128C28 112 22 92 22 82M22 82L16 74M22 82L22 72M22 82L29 75",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      {
        d: "M196 128C212 112 218 92 218 82M218 82L211 75M218 82L218 72M218 82L224 74",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ],
  },
  romantic: {
    paths: [
      {
        d: "M48 144C56 164 82 162 86 146M86 146L81 139M86 146L91 140",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      {
        d: "M192 144C184 164 158 162 154 146M154 146L149 140M154 146L159 139",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ],
  },
  stressed: {
    paths: [
      {
        d: "M44 134C28 128 22 114 26 102M26 102L20 96M26 102L27 94M26 102L33 98",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      {
        d: "M196 134C212 128 218 114 214 102M214 102L207 98M214 102L213 94M214 102L220 96",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ],
  },
  adventurous: {
    paths: [
      {
        d: "M42 132C26 122 18 104 22 90M22 90L15 84M22 90L22 81M22 90L29 84",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      {
        d: "M198 132C214 120 222 100 216 86M216 86L210 80M216 86L218 77M216 86L224 82",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ],
  },
  chill: {
    paths: [
      {
        d: "M44 138C26 142 18 130 22 118M22 118L16 113M22 118L22 110M22 118L28 113",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      {
        d: "M196 138C214 142 222 130 218 118M218 118L212 113M218 118L218 110M218 118L224 113",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ],
  },
  excited: {
    paths: [
      {
        d: "M42 124C24 108 18 88 20 76M20 76L14 68M20 76L21 66M20 76L28 70",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      {
        d: "M198 124C216 108 222 88 220 76M220 76L212 70M220 76L219 66M220 76L226 68",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ],
  },
};

export const CHARACTER_EYE_SPECS: Record<
  MoodId,
  {
    paths?: VectorPathSpec[];
    circles?: VectorCircleSpec[];
    pupils?: VectorCircleSpec[];
  }
> = {
  happy: {
    paths: [
      {
        d: "M72 112C76 98 94 98 98 112",
        stroke: "#071638",
        strokeWidth: 6,
        strokeLinecap: "round",
      },
      {
        d: "M142 112C146 98 164 98 168 112",
        stroke: "#071638",
        strokeWidth: 6,
        strokeLinecap: "round",
      },
    ],
    pupils: [
      { cx: 85, cy: 108, r: 2.5, fill: "#071638" },
      { cx: 155, cy: 108, r: 2.5, fill: "#071638" },
    ],
  },
  romantic: {
    paths: [
      {
        d: "M72 108C72 98 84 96 88 104C92 96 104 98 104 108C104 118 88 128 88 128C88 128 72 118 72 108Z",
        fill: "#FF087A",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
      {
        d: "M136 108C136 98 148 96 152 104C156 96 168 98 168 108C168 118 152 128 152 128C152 128 136 118 136 108Z",
        fill: "#FF087A",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
    ],
  },
  stressed: {
    paths: [
      { d: "M70 96L96 88", stroke: "#071638", strokeWidth: 5, strokeLinecap: "round" },
      { d: "M170 96L144 88", stroke: "#071638", strokeWidth: 5, strokeLinecap: "round" },
    ],
    circles: [
      { cx: 86, cy: 112, r: 9.5, fill: "#FFFFFF", stroke: "#071638", strokeWidth: 4 },
      { cx: 154, cy: 112, r: 9.5, fill: "#FFFFFF", stroke: "#071638", strokeWidth: 4 },
    ],
    pupils: [
      { cx: 86, cy: 113, r: 4.5, fill: "#071638" },
      { cx: 154, cy: 113, r: 4.5, fill: "#071638" },
    ],
  },
  adventurous: {
    paths: [
      {
        d: "M72 86C80 80 94 82 100 88",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
      },
      {
        d: "M140 88C146 82 158 80 166 86",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
      },
      {
        d: "M72 110C78 102 92 102 98 110",
        stroke: "#071638",
        strokeWidth: 5.5,
        strokeLinecap: "round",
      },
    ],
    circles: [
      { cx: 154, cy: 110, r: 10, fill: "#FFFFFF", stroke: "#071638", strokeWidth: 4 },
    ],
    pupils: [
      { cx: 155, cy: 110, r: 5, fill: "#071638" },
      { cx: 157, cy: 108, r: 1.8, fill: "#FFFFFF" },
    ],
  },
  chill: {
    paths: [
      {
        d: "M60 100H112L108 122C106 128 98 131 86 131C72 131 64 126 62 118L60 100Z",
        fill: "#071638",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
      {
        d: "M128 100H180L178 118C176 126 168 131 154 131C142 131 134 128 132 122L128 100Z",
        fill: "#071638",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
      { d: "M112 104H128", stroke: "#071638", strokeWidth: 5, strokeLinecap: "round" },
      { d: "M70 108L80 120", stroke: "#92F1C7", strokeWidth: 3.5, strokeLinecap: "round" },
      { d: "M138 108L148 120", stroke: "#92F1C7", strokeWidth: 3.5, strokeLinecap: "round" },
    ],
  },
  excited: {
    paths: [
      {
        d: "M86 88L91 101L105 101L94 109L98 122L86 114L74 122L78 109L67 101L81 101Z",
        fill: "#FFD36A",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
      {
        d: "M154 88L159 101L173 101L162 109L166 122L154 114L142 122L146 109L135 101L149 101Z",
        fill: "#FFD36A",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
    ],
    pupils: [
      { cx: 86, cy: 107, r: 2.2, fill: "#071638" },
      { cx: 154, cy: 107, r: 2.2, fill: "#071638" },
    ],
  },
};

export function getCharacterMouthPaths(
  moodId: MoodId,
  options: { isTyping?: boolean; hasError?: boolean } = {}
): VectorPathSpec[] {
  const { isTyping = false, hasError = false } = options;

  if (hasError) {
    return [
      {
        d: "M104 152C112 146 128 146 136 152",
        stroke: "#071638",
        strokeWidth: 5,
        strokeLinecap: "round",
      },
    ];
  }

  if (moodId === "happy" || moodId === "excited") {
    return [
      {
        d: isTyping
          ? "M90 132H150C148 164 134 174 120 174C106 174 92 164 90 132Z"
          : "M94 134H146C144 160 132 170 120 170C108 170 96 160 94 134Z",
        fill: "#071638",
        stroke: "#071638",
        strokeWidth: 4,
        strokeLinejoin: "round",
      },
      {
        d: "M106 156C112 148 128 148 134 156C130 165 125 167 120 167C115 167 110 165 106 156Z",
        fill: "#FF5796",
      },
    ];
  }

  if (moodId === "romantic") {
    return [
      {
        d: isTyping
          ? "M102 140C112 156 128 156 138 140"
          : "M106 142C114 152 126 152 134 142",
        stroke: "#071638",
        strokeWidth: 5.5,
        strokeLinecap: "round",
      },
    ];
  }

  if (moodId === "stressed") {
    return [
      {
        d: "M94 152C100 144 108 154 114 146C120 138 126 154 132 146C138 138 144 148 148 152",
        stroke: "#071638",
        strokeWidth: 4.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
    ];
  }

  if (moodId === "adventurous") {
    return [
      {
        d: isTyping
          ? "M98 138C110 156 132 156 144 136"
          : "M102 142C114 152 132 150 142 138",
        stroke: "#071638",
        strokeWidth: 5.5,
        strokeLinecap: "round",
      },
    ];
  }

  return [
    {
      d: isTyping
        ? "M102 146C114 156 128 156 138 144"
        : "M106 148C116 154 126 154 134 146",
      stroke: "#071638",
      strokeWidth: 5,
      strokeLinecap: "round",
    },
  ];
}
