// Placeholder mark: a stylised wave inside a rounded tile. Replace with the approved logo asset later.
export default function CoastCirclesLogo({ showWordmark = true, className = '' }) {
  return (
    <span className={`cc-brand-mark ${className}`.trim()}>
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="9" fill="#0b3c5d" />
        <path d="M5 13c3-3 6-3 9 0s6 3 9 0 4-2 4-2" fill="none" stroke="#5fb7b2" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M5 21c3-3 6-3 9 0s6 3 9 0 4-2 4-2" fill="none" stroke="#e8c79a" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {showWordmark && <span>CoastCircles</span>}
    </span>
  );
}
