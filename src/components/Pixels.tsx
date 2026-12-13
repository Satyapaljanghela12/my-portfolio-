export function Avatar() {
  return (
    <svg viewBox="0 0 24 24" className="avatar" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#232438" d="M2 24v-3h3v-2h4v-2H6v-3H4V8H3V5h2V3h4V1h7v2h3v2h2v9h-2v3h-3v2h4v2h2v3Z" />
      <path fill="#414566" d="M5 6h2V4h4V3h4v1h-3v1H9v1H7v2H5zm11-1h2v1h1v2h-1V7h-2z" />
      <path fill="#efac79" d="M7 9h3V7h2v2h4V8h1v2h1v3h2v2h-2v2h-2v1h-2v3h-4v-3H8v-2H6v-1H5v-2h2Z"/>
      <path fill="#ffd0a2" d="M8 10h9v6h-2v1H9v-2H8Z" />
      <path fill="#19182b" d="M6 11h13v1h-1v2h-5v-2h-2v2H7v-2H6zm5 5h3v1h-3Z"/>
      <path fill="#a9cde8" className="lenses" d="M8 12h2v1H8zm6 0h2v1h-2Z"/>
      <path fill="#f9aa36" d="M4 24v-3h4v-1h2v1h4v-1h2v1h4v3Z"/>
      <path fill="#823e17" d="M8 21h2v1h4v-1h2v1h-2v1h-4v-1H8Z"/>
    </svg>
  );
}

export function PixelIcon({ icon }: { icon: "browser" | "terminal" | "smile" }) {
  return (
    <svg className={`pixel pixel-${icon}`} viewBox="0 0 24 24" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      {icon === "smile" ? <>
        <path fillRule="evenodd" d="M8 2h8v2h4v4h2v8h-2v4h-4v2H8v-2H4v-4H2V8h2V4h4ZM8 4v2H6v2H4v8h2v2h2v2h8v-2h2v-2h2V8h-2V6h-2V4Z" />
        <path className="eyes" d="M8 8h2v4H8zm6 0h2v4h-2Z"/>
        <path fill="var(--pixel)" d="M8 14h2v2h4v-2h2v2h-2v2h-4v-2H8Z"/>
      </> : <>
        <path fillRule="evenodd" d="M1 3h22v18H1Zm2 2v2h18V5Zm0 4v10h18V9Z" />
        <path fill="var(--pixel)" d="M4 5h2v2H4zm4 0h2v2H8Z" />
        {icon === "browser" ?
          <path fill="var(--pixel)" d="M9 10h2v2h2v2h2v2h-2v2h-2v-2H9Z" /> :
          <>
            <path d="M5 11h2v2h2v2H7v2H5v-2h2v-2H5Z" />
            <path className="blink" fill="var(--pixel)" d="M11 16h6v1.5h-6Z" />
          </>}
      </>}
    </svg>
  );
}
