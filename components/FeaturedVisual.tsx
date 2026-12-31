import type { FeaturedKind } from "@/lib/content";

function NetworkVis() {
  const nodes: ReadonlyArray<[number, number, string]> = [
    [120, 30, "LLM"],
    [50, 90, "MCP"],
    [190, 90, "VEC"],
    [120, 100, "TS"],
    [50, 160, "NET"],
    [190, 160, "API"],
    [120, 180, "UI"],
  ];
  return (
    <svg className="network-vis" viewBox="0 0 240 200" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="networkGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.6" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g stroke="var(--accent)" strokeWidth="0.6" opacity="0.35">
        <line x1="120" y1="30" x2="50" y2="90">
          <animate attributeName="opacity" values="0.1;0.6;0.1" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="120" y1="30" x2="190" y2="90">
          <animate attributeName="opacity" values="0.6;0.1;0.6" dur="3s" repeatCount="indefinite" />
        </line>
        <line x1="120" y1="30" x2="120" y2="100" />
        <line x1="50" y1="90" x2="50" y2="160">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="190" y1="90" x2="190" y2="160">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.5s" repeatCount="indefinite" />
        </line>
        <line x1="120" y1="100" x2="50" y2="160" />
        <line x1="120" y1="100" x2="190" y2="160" />
        <line x1="50" y1="160" x2="120" y2="180" />
        <line x1="190" y1="160" x2="120" y2="180" />
      </g>
      {nodes.map(([x, y, l]) => (
        <g key={l}>
          <circle cx={x} cy={y} r="18" fill="url(#networkGlow)" opacity="0.4" />
          <circle cx={x} cy={y} r="10" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1" />
          <text x={x} y={y + 3} textAnchor="middle" fontSize="7" fill="var(--accent)" fontFamily="JetBrains Mono">
            {l}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AgVis() {
  const cells: { x: number; y: number; o: number }[] = [];
  const opacities = [0.18, 0.36, 0.5, 0.28, 0.22, 0.42];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      cells.push({
        x: 38 + col * 42,
        y: 108 + row * 16,
        o: opacities[(row * 4 + col) % opacities.length],
      });
    }
  }
  return (
    <svg className="ag-vis" viewBox="0 0 240 200" fill="none" aria-hidden="true">
      <g>
        {cells.map((c, i) => (
          <rect
            key={i}
            x={c.x}
            y={c.y}
            width={38}
            height={12}
            fill="var(--accent)"
            opacity={c.o}
            rx={1}
          />
        ))}
      </g>
      <line
        x1="120"
        y1="50"
        x2="120"
        y2="180"
        stroke="var(--accent)"
        strokeWidth="0.8"
        strokeDasharray="2 4"
        opacity="0.5"
      >
        <animate
          attributeName="opacity"
          values="0.2;0.6;0.2"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </line>
      <circle
        cx="120"
        cy="40"
        r="20"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="0.8"
        opacity="0.4"
      >
        <animate attributeName="r" values="18;36;18" dur="2.5s" repeatCount="indefinite" />
        <animate
          attributeName="opacity"
          values="0.5;0;0.5"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>
      <g transform="translate(120, 40)">
        <circle cx="-15" cy="0" r="5" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="0.8" />
        <circle cx="15" cy="0" r="5" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="0.8" />
        <rect x="-12" y="-3" width="24" height="6" rx="2" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.1" />
      </g>
      <g fontFamily="JetBrains Mono" fontSize="6" fill="var(--accent)" opacity="0.7" letterSpacing="0.5">
        <text x="38" y="190">app</text>
        <text x="106" y="190">admin</text>
        <text x="170" y="190">commodities</text>
      </g>
    </svg>
  );
}

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="fv-phone">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}

function ScreenAndPhone(props: {
  screen: string;
  screenAlt: string;
  phone: string;
  phoneAlt: string;
}) {
  return (
    <div className="fv fv-duo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="fv-screen" src={props.screen} alt={props.screenAlt} loading="lazy" />
      <Phone src={props.phone} alt={props.phoneAlt} />
    </div>
  );
}

export function FeaturedVisual({ kind }: { kind: FeaturedKind }) {
  if (kind === "hopechest") {
    return (
      <div className="fv fv-phones">
        <Phone
          src="/shots/hopechest-sealed.webp"
          alt="Hopechest app: today's question, with one answer sealed until the other person writes"
        />
        <Phone
          src="/shots/hopechest-opened.webp"
          alt="Hopechest app: two answers opened together"
        />
      </div>
    );
  }
  if (kind === "clear") {
    return (
      <ScreenAndPhone
        screen="/shots/clearreport-review.webp"
        screenAlt="ClearReport on the web: AI review of an incident report"
        phone="/shots/clearreport-phone.webp"
        phoneAlt="ClearReport on a phone: choosing which state form to start"
      />
    );
  }
  if (kind === "mutiny") {
    return (
      <ScreenAndPhone
        screen="/shots/mutiny-tv.webp"
        screenAlt="Mutiny on a TV: the plank vote, with two players named"
        phone="/shots/mutiny-phone.webp"
        phoneAlt="Mutiny on a player's phone: choosing who walks the plank"
      />
    );
  }
  if (kind === "write") {
    return (
      <div className="fv fv-write" aria-hidden="true">
        <div className="fv-editor">
          <div className="fv-date">THIS WEEK&apos;S PIECE</div>
          <div className="fv-draft">
            The words used to come easier. They can again.
            <span className="fv-caret"></span>
          </div>
        </div>
        <div className="fv-lock">written by you</div>
      </div>
    );
  }
  if (kind === "network") {
    return (
      <div className="fv fv-network">
        <NetworkVis />
      </div>
    );
  }
  return (
    <div className="fv fv-ag">
      <AgVis />
    </div>
  );
}
