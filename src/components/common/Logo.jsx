function Logo({ className = "h-12 w-auto" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 130"
      fill="none"
      role="img"
      aria-labelledby="logo-title"
      className={className}
    >
      <title id="logo-title">VitalMove Physiotherapy</title>

      {/* Brand symbol */}
      <g transform="translate(15 12)">
        <circle cx="51" cy="14" r="10" fill="#174C4F" />

        <path
          d="M10 32 C30 29 44 43 51 56 C62 35 79 24 99 27"
          stroke="#174C4F"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M24 43 C35 62 42 79 51 95"
          stroke="#174C4F"
          strokeWidth="9"
          strokeLinecap="round"
        />

        <path
          d="M51 95 C63 74 74 56 87 43"
          stroke="#81A99A"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>

      {/* Brand name */}
      <text
        x="133"
        y="65"
        fontFamily="Manrope, Arial, sans-serif"
        fontSize="43"
        fontWeight="700"
        letterSpacing="-1.8"
        fill="#174C4F"
      >
        VitalMove
      </text>

      {/* Brand tagline */}
      <text
        x="136"
        y="88"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="10.5"
        fontWeight="500"
        letterSpacing="1.9"
        fill="#647473"
      >
        PHYSIOTHERAPY &amp; REHABILITATION
      </text>
    </svg>
  );
}

export default Logo;
