/**
 * Bespoke architectural SVG visuals for RACKROOT's Microsoft.com-structured layout.
 * Palette strictly derived from the RACKROOT PDF logo: Obsidian (#0B1219),
 * Cobalt (#1848D8 / #143DB3), Deep Indigo (#0D2258), and Cyan/Teal (#08A8D0).
 */

export function HeroBannerVisual({ variant }: { variant: 'primary' | 'secondary' }) {
  if (variant === 'secondary') {
    return (
      <svg
        viewBox="0 0 1600 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rrHero2Bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#081533" />
            <stop offset="52%" stopColor="#0D2258" />
            <stop offset="100%" stopColor="#0B1219" />
          </linearGradient>
          <radialGradient id="rrHero2Glow" cx="72%" cy="48%" r="45%">
            <stop offset="0%" stopColor="#08A8D0" stopOpacity="0.42" />
            <stop offset="55%" stopColor="#1848D8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#081533" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rrPlaneA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2162EC" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#08A8D0" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="rrPlaneB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#08A8D0" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1848D8" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="1600" height="600" fill="url(#rrHero2Bg)" />
        <rect width="1600" height="600" fill="url(#rrHero2Glow)" />

        {/* Architectural perspective grid */}
        <g stroke="#67DAE8" strokeOpacity="0.08" strokeWidth="1">
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v-${i}`} x1={620 + i * 70} y1="0" x2={620 + i * 70} y2="600" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h-${i}`} x1="560" y1={i * 75} x2="1600" y2={i * 75} />
          ))}
        </g>

        {/* Layered isometric enterprise planes */}
        <g transform="translate(860, 75)">
          <polygon points="270,40 540,170 270,300 0,170" fill="url(#rrPlaneA)" stroke="#4B85F5" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="270,120 540,250 270,380 0,250" fill="url(#rrPlaneB)" stroke="#22C3D8" strokeOpacity="0.55" strokeWidth="1.2" />
          <polygon points="270,200 540,330 270,460 0,330" fill="#0B1219" fillOpacity="0.45" stroke="#1848D8" strokeOpacity="0.7" strokeWidth="1.5" />
          {/* Vertical connector pillars */}
          <line x1="270" y1="40" x2="270" y2="200" stroke="#67DAE8" strokeOpacity="0.6" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="540" y1="170" x2="540" y2="330" stroke="#22C3D8" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="0" y1="170" x2="0" y2="330" stroke="#4B85F5" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="270" cy="170" r="10" fill="#08A8D0" />
          <circle cx="270" cy="170" r="26" fill="none" stroke="#67DAE8" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx="405" cy="235" r="5" fill="#4B85F5" />
          <circle cx="135" cy="235" r="5" fill="#22C3D8" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1600 600"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rrHero1Bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B1219" />
          <stop offset="55%" stopColor="#0E1B2E" />
          <stop offset="100%" stopColor="#0A1A36" />
        </linearGradient>
        <radialGradient id="rrHero1Orb" cx="74%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#1848D8" stopOpacity="0.52" />
          <stop offset="48%" stopColor="#08A8D0" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B1219" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rrArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1848D8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#08A8D0" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="1600" height="600" fill="url(#rrHero1Bg)" />
      <rect width="1600" height="600" fill="url(#rrHero1Orb)" />

      {/* Subtle architectural coordinate grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.035" strokeWidth="1">
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={`gv-${i}`} x1={i * 72} y1="0" x2={i * 72} y2="600" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`gh-${i}`} x1="0" y1={i * 72} x2="1600" y2={i * 72} />
        ))}
      </g>

      {/* Concentric arcs echoing Page 1 of the RACKROOT PDF profile */}
      <g transform="translate(1160, 300)">
        <circle r="440" fill="none" stroke="#1848D8" strokeOpacity="0.22" strokeWidth="1" />
        <circle r="350" fill="#0F2038" fillOpacity="0.35" stroke="#2162EC" strokeOpacity="0.35" strokeWidth="1.2" />
        <circle r="260" fill="#102542" fillOpacity="0.35" stroke="url(#rrArcGrad)" strokeOpacity="0.65" strokeWidth="1.5" />
        <circle r="170" fill="#0B182C" fillOpacity="0.6" stroke="#22C3D8" strokeOpacity="0.45" strokeWidth="1.2" />

        {/* Orbital connected nodes */}
        <line x1="-260" y1="0" x2="260" y2="0" stroke="#4B85F5" strokeOpacity="0.25" strokeWidth="1" />
        <line x1="0" y1="-260" x2="0" y2="260" stroke="#22C3D8" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="-184" cy="-184" r="6" fill="#2162EC" />
        <circle cx="184" cy="-184" r="6" fill="#08A8D0" />
        <circle cx="-184" cy="184" r="6" fill="#22C3D8" />
        <circle cx="184" cy="184" r="6" fill="#4B85F5" />

        {/* Stylized RACKROOT geometric bar motif at center */}
        <g transform="translate(-44, -48)">
          <rect x="0" y="0" width="14" height="96" fill="#1848D8" />
          <rect x="26" y="0" width="14" height="96" fill="url(#rrArcGrad)" />
          <path
            d="M52 2 H72 C92 2 104 14 104 32 C104 49 92 60 72 60 L98 95"
            fill="none"
            stroke="#22C3D8"
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </g>
      </g>
    </svg>
  );
}

export function CardArtwork({
  kind,
}: {
  kind:
    | 'infrastructure'
    | 'cloud'
    | 'cybersecurity'
    | 'iot'
    | 'delivery'
    | 'industries'
    | 'governance'
    | 'partnerships';
}) {
  return (
    <svg
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      aria-hidden="true"
    >
      {kind === 'infrastructure' && (
        <>
          <defs>
            <linearGradient id="caInfra" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1219" />
              <stop offset="100%" stopColor="#122B5C" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#caInfra)" />
          <g stroke="#4B85F5" strokeOpacity="0.18" strokeWidth="1">
            <line x1="0" y1="120" x2="640" y2="120" />
            <line x1="0" y1="240" x2="640" y2="240" />
            <line x1="160" y1="0" x2="160" y2="360" />
            <line x1="320" y1="0" x2="320" y2="360" />
            <line x1="480" y1="0" x2="480" y2="360" />
          </g>
          {/* Structured server rack / network spine silhouette */}
          <g transform="translate(150, 62)">
            {[0, 1, 2].map((col) => (
              <g key={col} transform={`translate(${col * 124}, 0)`}>
                <rect x="0" y="0" width="92" height="236" rx="3" fill="#0F1B2B" stroke="#2162EC" strokeOpacity="0.55" strokeWidth="1.5" />
                {[0, 1, 2, 3, 4].map((row) => (
                  <g key={row} transform={`translate(12, ${18 + row * 42})`}>
                    <rect width="68" height="26" rx="2" fill="#162944" stroke="#08A8D0" strokeOpacity={col === 1 ? 0.55 : 0.25} strokeWidth="1" />
                    <rect x="8" y="10" width="28" height="6" fill={row % 2 === 0 ? '#08A8D0' : '#4B85F5'} fillOpacity="0.7" />
                    <circle cx="56" cy="13" r="3" fill="#67DAE8" fillOpacity={col === 1 ? 0.9 : 0.45} />
                  </g>
                ))}
              </g>
            ))}
            <line x1="92" y1="68" x2="124" y2="68" stroke="#22C3D8" strokeWidth="2" />
            <line x1="216" y1="152" x2="248" y2="152" stroke="#4B85F5" strokeWidth="2" />
          </g>
        </>
      )}

      {kind === 'cloud' && (
        <>
          <defs>
            <linearGradient id="caCloud" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0D2258" />
              <stop offset="100%" stopColor="#075B75" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#caCloud)" />
          <g transform="translate(150, 48)">
            <polygon points="170,22 330,100 170,178 10,100" fill="#1848D8" fillOpacity="0.4" stroke="#87B0FA" strokeOpacity="0.7" strokeWidth="1.5" />
            <polygon points="170,84 330,162 170,240 10,162" fill="#08A8D0" fillOpacity="0.28" stroke="#67DAE8" strokeOpacity="0.7" strokeWidth="1.5" />
            <polygon points="170,146 330,224 170,302 10,224" fill="#0B1219" fillOpacity="0.52" stroke="#2162EC" strokeOpacity="0.8" strokeWidth="1.5" />
            <circle cx="170" cy="100" r="9" fill="#FFFFFF" />
            <circle cx="170" cy="100" r="20" fill="none" stroke="#67DAE8" strokeOpacity="0.7" strokeWidth="1.2" />
          </g>
        </>
      )}

      {kind === 'cybersecurity' && (
        <>
          <defs>
            <linearGradient id="caSec" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1219" />
              <stop offset="100%" stopColor="#0B2E3D" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#caSec)" />
          <g transform="translate(320, 180)">
            <circle r="145" fill="none" stroke="#08A8D0" strokeOpacity="0.18" strokeWidth="1" />
            <circle r="112" fill="none" stroke="#1848D8" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="5 5" />
            <path
              d="M0,-96 L78,-62 L78,12 C78,66 42,102 0,120 C-42,102 -78,66 -78,12 L-78,-62 Z"
              fill="#102235"
              stroke="#22C3D8"
              strokeWidth="2.5"
            />
            <path
              d="M0,-66 L50,-44 L50,8 C50,46 27,72 0,85 C-27,72 -50,46 -50,8 L-50,-44 Z"
              fill="#1848D8"
              fillOpacity="0.32"
              stroke="#4B85F5"
              strokeWidth="1.2"
            />
            <path d="M-20,6 L-5,22 L26,-12" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      )}

      {kind === 'iot' && (
        <>
          <defs>
            <linearGradient id="caIot" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#091827" />
              <stop offset="100%" stopColor="#143DB3" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#caIot)" />
          <g stroke="#67DAE8" strokeOpacity="0.45" strokeWidth="1.5">
            <line x1="120" y1="100" x2="320" y2="180" />
            <line x1="140" y1="265" x2="320" y2="180" />
            <line x1="520" y1="95" x2="320" y2="180" />
            <line x1="505" y1="260" x2="320" y2="180" />
            <line x1="320" y1="58" x2="320" y2="180" />
            <line x1="120" y1="100" x2="320" y2="58" strokeOpacity="0.25" />
            <line x1="520" y1="95" x2="320" y2="58" strokeOpacity="0.25" />
          </g>
          {[
            [120, 100],
            [140, 265],
            [520, 95],
            [505, 260],
            [320, 58],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="18" fill="#0B1219" stroke="#22C3D8" strokeWidth="1.5" />
              <circle cx={cx} cy={cy} r="6" fill="#67DAE8" />
            </g>
          ))}
          <circle cx="320" cy="180" r="36" fill="#1848D8" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="320" cy="180" r="14" fill="#FFFFFF" />
        </>
      )}

      {kind === 'delivery' && (
        <>
          <rect width="640" height="360" fill="#EFF4FF" />
          <g transform="translate(56, 118)">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <g key={i} transform={`translate(${i * 76}, ${i % 2 === 0 ? 0 : 28})`}>
                <rect width="58" height="92" rx="3" fill={i === 0 || i === 6 ? '#1848D8' : i === 3 ? '#08A8D0' : '#FFFFFF'} stroke="#1848D8" strokeOpacity="0.28" strokeWidth="1.2" />
                <text
                  x="29"
                  y="52"
                  textAnchor="middle"
                  fill={i === 0 || i === 6 || i === 3 ? '#FFFFFF' : '#0F1722'}
                  fontSize="16"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="500"
                >
                  0{i + 1}
                </text>
              </g>
            ))}
          </g>
        </>
      )}

      {kind === 'industries' && (
        <>
          <rect width="640" height="360" fill="#EDFBFD" />
          <g transform="translate(110, 56)">
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => {
                const idx = r * 3 + c;
                const fill =
                  idx === 4 ? '#1848D8' : idx % 2 === 0 ? '#0B1219' : '#08A8D0';
                return (
                  <rect
                    key={idx}
                    x={c * 144}
                    y={r * 86}
                    width="124"
                    height="68"
                    rx="3"
                    fill={fill}
                    fillOpacity={idx === 4 ? 0.95 : idx % 2 === 0 ? 0.88 : 0.72}
                  />
                );
              })
            )}
          </g>
        </>
      )}

      {kind === 'governance' && (
        <>
          <rect width="640" height="360" fill="#0B1219" />
          <g stroke="#22C3D8" strokeOpacity="0.25" strokeWidth="1">
            <rect x="88" y="64" width="464" height="232" rx="4" fill="#101B28" />
          </g>
          <g transform="translate(128, 108)">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(0, ${i * 38})`}>
                <rect x="0" y="0" width="22" height="22" rx="3" fill={i < 3 ? '#1848D8' : '#08A8D0'} />
                <path d="M5,11 L9,15 L17,7" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="38" y="5" width={i === 1 ? 260 : i === 2 ? 210 : 300} height="12" rx="2" fill="#FFFFFF" fillOpacity={0.22 + i * 0.08} />
              </g>
            ))}
          </g>
        </>
      )}

      {kind === 'partnerships' && (
        <>
          <rect width="640" height="360" fill="#F1F4F8" />
          <g transform="translate(320, 180)">
            <circle cx="-68" cy="0" r="88" fill="#1848D8" fillOpacity="0.16" stroke="#1848D8" strokeWidth="2" />
            <circle cx="68" cy="0" r="88" fill="#08A8D0" fillOpacity="0.16" stroke="#08A8D0" strokeWidth="2" />
            <circle cx="0" cy="0" r="24" fill="#0B1219" />
            <circle cx="0" cy="0" r="8" fill="#22C3D8" />
          </g>
        </>
      )}
    </svg>
  );
}

export function SpotlightBannerVisual({
  variant,
}: {
  variant: 'connected' | 'africa' | 'innovation';
}) {
  if (variant === 'africa') {
    return (
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sbAfrica" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B1219" />
            <stop offset="60%" stopColor="#0F254A" />
            <stop offset="100%" stopColor="#075B75" />
          </linearGradient>
        </defs>
        <rect width="1440" height="480" fill="url(#sbAfrica)" />
        <g transform="translate(1010, 240)">
          <circle r="260" fill="none" stroke="#67DAE8" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="5 5" />
          <circle r="190" fill="#1848D8" fillOpacity="0.12" stroke="#4B85F5" strokeOpacity="0.45" strokeWidth="1.4" />
          <circle r="120" fill="#08A8D0" fillOpacity="0.14" stroke="#22C3D8" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle r="50" fill="#1848D8" fillOpacity="0.4" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.5" />
          <circle r="10" fill="#FFFFFF" />
          <text x="0" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Kenya
          </text>
          <text x="128" y="-22" fill="#67DAE8" fontSize="12" fontFamily="Public Sans, sans-serif">
            East Africa
          </text>
          <text x="-198" y="42" textAnchor="end" fill="#BED3FC" fontSize="12" fontFamily="Public Sans, sans-serif">
            Continental
          </text>
          <text x="200" y="140" fill="#A4B0C0" fontSize="12" fontFamily="Public Sans, sans-serif">
            Global
          </text>
        </g>
      </svg>
    );
  }

  if (variant === 'innovation') {
    return (
      <svg
        viewBox="0 0 1440 480"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sbInnov" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#081533" />
            <stop offset="100%" stopColor="#0E2E4A" />
          </linearGradient>
        </defs>
        <rect width="1440" height="480" fill="url(#sbInnov)" />
        <g transform="translate(780, 60)">
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${i * 112}, ${Math.abs(2 - i) * 32})`}>
              <rect width="84" height={300 - Math.abs(2 - i) * 60} rx="4" fill="#1848D8" fillOpacity={0.18 + i * 0.08} stroke="#22C3D8" strokeOpacity="0.48" strokeWidth="1.2" />
              <line x1="16" y1="28" x2="68" y2="28" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" />
              <line x1="16" y1="46" x2="52" y2="46" stroke="#67DAE8" strokeOpacity="0.55" strokeWidth="2" />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sbConn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B1219" />
          <stop offset="55%" stopColor="#113182" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
      </defs>
      <rect width="1440" height="480" fill="url(#sbConn)" />
      <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={i} x1={720 + i * 52} y1="0" x2={600 + i * 52} y2="480" />
        ))}
      </g>
      <g transform="translate(1060, 240)">
        <circle r="180" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
        <circle r="126" fill="#0B1219" fillOpacity="0.35" stroke="#67DAE8" strokeOpacity="0.55" strokeWidth="1.5" />
        <circle r="68" fill="#1848D8" fillOpacity="0.55" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.5" />
        <circle r="16" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
