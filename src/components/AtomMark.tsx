export function AtomMark() {
  return (
    <>
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={angle}
          cx="12"
          cy="12"
          rx="11.3"
          ry="4.3"
          transform={`rotate(${angle} 12 12)`}
          stroke="currentColor"
          strokeWidth="1.25"
          fill="none"
        />
      ))}
      <circle cx="12" cy="12" r="2.15" fill="currentColor" />
    </>
  );
}
