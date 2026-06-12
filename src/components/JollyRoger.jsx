/**
 * Minimal line-art jolly roger — a geometric skull over crossed
 * bones, with a single accent band across the top. Drawn with
 * currentColor so it inherits text color and flips automatically
 * with the theme. This is the brand mark.
 *
 * Decorative by default (aria-hidden); pass a `title` to give it
 * an accessible name when it stands alone as a link/logo.
 */
export default function JollyRoger({ size = 28, title, className }) {
  const labelled = Boolean(title)
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={labelled ? 'img' : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={labelled ? title : undefined}
    >
      {/* Crossed bones */}
      <path d="M9 33 L39 13" opacity="0.9" />
      <path d="M9 13 L39 33" opacity="0.9" />
      <circle cx="8.5" cy="33.5" r="2.2" />
      <circle cx="11.5" cy="36.5" r="2.2" />
      <circle cx="39.5" cy="14.5" r="2.2" />
      <circle cx="36.5" cy="11.5" r="2.2" />
      <circle cx="8.5" cy="13.5" r="2.2" />
      <circle cx="11.5" cy="10.5" r="2.2" />
      <circle cx="39.5" cy="33.5" r="2.2" />
      <circle cx="36.5" cy="36.5" r="2.2" />

      {/* Skull cranium + jaw */}
      <path d="M24 13 C16.5 13 13 18 13 23.5 C13 27 14.8 29.2 17 30.4 L17 33.5 C17 35 18.2 36 19.8 36 L28.2 36 C29.8 36 31 35 31 33.5 L31 30.4 C33.2 29.2 35 27 35 23.5 C35 18 31.5 13 24 13 Z" />
      {/* Eyes */}
      <circle cx="19.5" cy="23" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="28.5" cy="23" r="2.4" fill="currentColor" stroke="none" />
      {/* Nose */}
      <path d="M24 26 L22.6 29 L25.4 29 Z" fill="currentColor" stroke="none" />

      {/* Straw-hat band — the accent wink */}
      <path d="M15 13 L33 13" stroke="var(--accent)" strokeWidth="2.4" />
    </svg>
  )
}
