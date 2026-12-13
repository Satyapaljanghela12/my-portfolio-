"use client";

import { useState } from "react";

export default function Cat() {
  const [active, setActive] = useState(false);
  return (
    <>
      <button className="cat-toggle glass" role="switch" aria-checked={active} onClick={() => setActive(!active)}>
        Cat mode <span />
      </button>
      {active && (
        <div className="cat-path" aria-hidden="true">
          <svg viewBox="0 0 32 22" fill="#ffa344" shapeRendering="crispEdges">
            <path className="tail" d="M9 15H5v-2H3v-2H1V6h3v4h2v2h3Z"/>
            <path d="M7 19v-7h2v-2h8V2h2v2h2v2h5V4h2V2h2v13h-2v2h-3v2Z"/>
            <path fill="#fff2d8" d="M15 17h4v-3h2v-2h6v2h2v2h-3v2H15Z"/>
            <path fill="#372739" d="M20 9h2v3h-2zm7 0h2v3h-2zm-4 4h3v1h-3Z"/>
            <path fill="#ce621a" d="M10 10h2v3h-2zm4 0h2v3h-2zm8-4h2v2h-2z"/>
            <path className="paws" d="M7 18h4v4H7zm7 0h3v3h-3zm6 0h4v4h-4Z"/>
          </svg>
        </div>
      )}
    </>
  );
}
