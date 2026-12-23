// A shared 8 × 10 grid keeps the two lines of the wordmark aligned.
const glyphs = {
  A: "M0 10V2H1V1H2V0H6V1H7V2H8V10H6V7H2V10ZM2 2V5H6V2Z",
  S: "M1 0H8V2H2V4H7V5H8V9H7V10H0V8H6V6H1V5H0V1H1Z",
  B: "M0 0H7V1H8V4H7V6H8V9H7V10H0ZM2 2V4H6V2ZM2 6V8H6V6Z",
  G: "M1 0H8V2H2V8H6V6H4V4H8V10H1V9H0V1H1Z",
  O: "M1 0H7V1H8V9H7V10H1V9H0V1H1ZM2 2V8H6V2Z",
  N: "M0 10V0H2V2H3V3H4V4H5V5H6V0H8V10H6V8H5V7H4V6H3V5H2V10Z",
};

export function CloudGraphic() {
  return (
    <figure className="cloud-graphic" aria-hidden="true">
      <svg viewBox="0 0 53 22" fill="currentColor" fillRule="evenodd">
        {(["ASBG", "SOGANG"] as const).map((line, row) => (
          <g key={line} transform={`translate(0 ${row * 12})`}>
            {Array.from(line, (letter, index) => (
              <path
                key={index}
                transform={`translate(${index * 9} 0)`}
                d={glyphs[letter as keyof typeof glyphs]}
              />
            ))}
          </g>
        ))}
        <path d="M38 10V9H37V8H36V5H37V4H38V3H40V2H41V1H42V0H47V1H48V2H49V4H51V5H52V6H53V8H52V9H51V10Z" />
        <path
          fill="var(--color-background)"
          d="M42 3H43V4H42V5H41V6H42V7H43V8H42V7H41V6H40V5H41V4H42ZM47 3H46V4H47V5H48V6H47V7H46V8H47V7H48V6H49V5H48V4H47Z"
        />
      </svg>
      <figcaption>
        <span>LEARN</span>
        <span>BUILD</span>
        <span>SHARE</span>
      </figcaption>
    </figure>
  );
}
