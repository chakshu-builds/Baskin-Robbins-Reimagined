/**
 * Reusable 3D-shaded Baskin Robbins paper cup matching 03-Result.png:
 * - Cylindrical pink gradient shading & subtle paper rim bevel
 * - No empty white oval opening (front curved rim wraps cleanly across the scoop)
 * - Soft top-rim contact shadow where the scoop nests inside the cup
 * - Large centered white scalloped-cloud BR logo badge
 */
interface BrandedCupProps {
  className?: string;
}

export function BrandedCup({ className = "" }: BrandedCupProps) {
  return (
    <div className={`relative select-none ${className}`}>
      <svg
        aria-label="Baskin Robbins ice cream cup"
        viewBox="0 0 300 186"
        fill="none"
        className="h-auto w-full"
      >
        <defs>
          {/* Cylindrical 3D paper-cup shading */}
          <linearGradient id="brCupBody3D" x1="18" y1="20" x2="282" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D61E76" />
            <stop offset="22%" stopColor="#FF5AA7" />
            <stop offset="46%" stopColor="#FF72B6" />
            <stop offset="76%" stopColor="#F0368C" />
            <stop offset="100%" stopColor="#B81260" />
          </linearGradient>

          {/* Subtle vertical paper shading */}
          <linearGradient id="brCupVerticalShade" x1="150" y1="22" x2="150" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#071638" stopOpacity="0.16" />
            <stop offset="18%" stopColor="#071638" stopOpacity="0" />
            <stop offset="82%" stopColor="#071638" stopOpacity="0" />
            <stop offset="100%" stopColor="#071638" stopOpacity="0.14" />
          </linearGradient>

          {/* Rolled white rim highlight */}
          <linearGradient id="brRimGrad" x1="150" y1="6" x2="150" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#FDF6FA" />
            <stop offset="100%" stopColor="#E6D5E0" />
          </linearGradient>

          <clipPath id="brCupBodyClip">
            <path d="M22 20C55 32 102 36 150 36C198 36 245 32 278 20L244 162C240 175 210 182 150 182C90 182 60 175 56 162L22 20Z" />
          </clipPath>
        </defs>

        {/* Cup Body */}
        <path
          d="M22 20C55 32 102 36 150 36C198 36 245 32 278 20L244 162C240 175 210 182 150 182C90 182 60 175 56 162L22 20Z"
          fill="url(#brCupBody3D)"
        />

        {/* Soft vertical & rim-underside shading */}
        <g clipPath="url(#brCupBodyClip)">
          <rect x="0" y="0" width="300" height="190" fill="url(#brCupVerticalShade)" />
          {/* Subtle curved specular highlight on left-front */}
          <ellipse cx="96" cy="100" rx="34" ry="82" fill="#FFFFFF" fillOpacity="0.11" />
        </g>

        {/* Front Rolled White Rim (wraps cleanly over the seated scoop, no empty oval) */}
        <path
          d="M12 14C12 10 16 8 21 10C56 22 103 26 150 26C197 26 244 22 279 10C284 8 288 10 288 14C288 22 283 26 276 28C242 39 196 42 150 42C104 42 58 39 24 28C17 26 12 22 12 14Z"
          fill="url(#brRimGrad)"
        />
        <path
          d="M20 26C56 37 102 41 150 41C198 41 244 37 280 26"
          stroke="#D7BECB"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Large Centered White Scalloped-Cloud BR Logo Badge */}
        <g transform="translate(150 107)">
          {/* Cloud scallop silhouette */}
          <path
            d="M-54 -14C-64 -24 -52 -42 -36 -36C-28 -48 -6 -48 2 -38C12 -48 34 -46 40 -34C56 -38 66 -20 56 -8C66 6 56 24 40 20C32 34 10 34 2 24C-8 34 -30 32 -36 20C-52 24 -64 6 -54 -14Z"
            fill="#FFFFFF"
            filter="drop-shadow(0 3px 6px rgba(7,22,56,0.14))"
          />
          {/* Bold Navy B + Signature Pink R */}
          <text
            x="-3"
            y="10"
            textAnchor="end"
            fill="#071638"
            fontFamily="var(--font-hero), 'Lilita One', sans-serif"
            fontSize="48"
            fontWeight="900"
            letterSpacing="-1"
          >
            B
          </text>
          <text
            x="1"
            y="10"
            textAnchor="start"
            fill="#FF087A"
            fontFamily="var(--font-hero), 'Lilita One', sans-serif"
            fontSize="48"
            fontWeight="900"
            letterSpacing="-1"
          >
            R
          </text>
        </g>
      </svg>
    </div>
  );
}
