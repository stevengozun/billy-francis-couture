export function BrandMark({ size = 52 }: { size?: number }) {
  return (
    <span
      className="brand-mark"
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <circle cx="50" cy="50" r="49.5" fill="#ffffff" stroke="#1A1A1A" strokeWidth="1" />
        <text
          x="50" y="54"
          textAnchor="middle"
          fontFamily="Helvetica, Arial, sans-serif"
          fontWeight={900}
          fontSize="9"
          fill="#1A1A1A"
          textLength="82"
          lengthAdjust="spacingAndGlyphs"
        >
          BILLYFRANCISCOUTURE
        </text>
      </svg>
    </span>
  );
}
