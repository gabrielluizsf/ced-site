// The editor's orb at radius 56. Angles grow clockwise, as on screen.
export function Orb({ className = '' }: { className?: string }) {
  return (
    <svg className={`orb ${className}`} viewBox="-59 -59 118 118" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round">
      <circle r="56" fill="var(--accent)" opacity=".07" />
      <circle r="56" stroke="var(--accent)" strokeWidth="1.5" opacity=".3" />
      <path className="orb-outer" d="M56 0A56 56 0 1 1-39.598-39.598" stroke="var(--accent)" strokeWidth="3" opacity=".95" />
      <path className="orb-inner" d="M45 0A45 45 0 0 1-36.406 26.45" stroke="var(--accent2)" strokeWidth="2" opacity=".7" />
      <circle r="35" stroke="var(--accent2)" strokeWidth="1" opacity=".22" />
      <circle r="24" fill="var(--accent)" opacity=".1" />
      <circle r="24" stroke="var(--fg)" strokeWidth="1.5" opacity=".85" />
    </svg>
  );
}
