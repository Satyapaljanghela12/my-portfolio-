// Soft pools of light form a backdrop that drifts independently of the page.
export default function LightPlay() {
  return (
    <div className="light-play" aria-hidden="true">
      {[0, 1].map((layer) => (
        <svg key={layer} viewBox="0 0 1500 900" preserveAspectRatio="xMidYMid slice">
          <g transform="rotate(-43 750 450)">
            {Array.from({ length: 115 }, (_, i) => {
              const noise = (k: number) => Math.abs(Math.sin(i * 96.47 + k * 17 + layer * 42) * 823) % 1;
              const row = Math.floor(i / 8);
              const x = (i % 8) * 140 + noise(1) * 160 + 320 + (row % 3) * 24;
              return <ellipse key={i} cx={Math.round(x)} cy={Math.round(row * 74 - 140 + noise(2) * 100)}
                rx={35 + Math.floor(noise(3) * 145)} ry={8 + Math.floor(noise(4) * 21)}
                opacity={Math.round(noise(5) * 75) / 100} />;
            })}
          </g>
        </svg>
      ))}
    </div>
  );
}
