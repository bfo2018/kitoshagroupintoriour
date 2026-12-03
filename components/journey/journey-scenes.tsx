/** Lightweight SVG story scenes — CSS-animated, no image assets. */

type SceneProps = { className?: string };

export function JourneyScene({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "choose":
      return <SceneChoose className={className} />;
    case "finalise":
      return <SceneTalk className={className} />;
    case "advance":
      return <ScenePayment className={className} />;
    case "production":
      return <SceneFactory className={className} />;
    case "qc":
      return <SceneQc className={className} />;
    case "dispatch":
      return <SceneTruck className={className} />;
    case "delivery":
      return <SceneDelivery className={className} />;
    case "install":
      return <SceneInstall className={className} />;
    default:
      return <SceneChoose className={className} />;
  }
}

function SceneChoose({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      {/* Furniture silhouette */}
      <rect x="88" y="38" width="48" height="36" rx="4" fill="var(--card)" stroke="var(--border)" />
      <rect x="94" y="28" width="36" height="12" rx="2" fill="var(--accent)" opacity="0.35" />
      {/* Person pointing */}
      <g className="journey-bob">
        <circle cx="42" cy="34" r="8" fill="var(--text)" opacity="0.85" />
        <path
          d="M34 44c0 0 2 22 8 22s8-8 8-14"
          fill="none"
          stroke="var(--text)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M42 52l18-6"
          className="journey-arm"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
      {/* Cursor spark */}
      <circle cx="78" cy="42" r="3" fill="var(--price)" className="journey-pulse" />
    </svg>
  );
}

function SceneTalk({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      {/* Desk */}
      <rect x="30" y="68" width="100" height="8" rx="2" fill="var(--border)" />
      {/* Quote paper */}
      <rect x="58" y="48" width="44" height="28" rx="3" fill="var(--card)" stroke="var(--border)" />
      <path d="M66 56h28M66 62h20M66 68h24" stroke="var(--muted)" strokeWidth="1.5" />
      {/* Left person */}
      <g className="journey-bob">
        <circle cx="40" cy="36" r="7" fill="var(--text)" opacity="0.85" />
        <path d="M34 46c2 16 6 20 6 20s4-6 6-16" fill="none" stroke="var(--text)" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Right person (sales) */}
      <g className="journey-bob-delay">
        <circle cx="120" cy="36" r="7" fill="var(--accent)" />
        <path d="M114 46c2 16 6 20 6 20s4-6 6-16" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* Speech bubbles */}
      <g className="journey-talk">
        <ellipse cx="56" cy="22" rx="12" ry="8" fill="var(--card)" stroke="var(--border)" />
        <ellipse cx="104" cy="20" rx="14" ry="9" fill="var(--card)" stroke="var(--border)" />
      </g>
    </svg>
  );
}

function ScenePayment({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      <g className="journey-bob">
        <circle cx="55" cy="36" r="8" fill="var(--text)" opacity="0.85" />
        <path d="M48 46c2 18 7 22 7 22s5-6 7-18" fill="none" stroke="var(--text)" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g className="journey-bob-delay">
        <circle cx="105" cy="36" r="8" fill="var(--accent)" />
        <path d="M98 46c2 18 7 22 7 22s5-6 7-18" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* Handshake / coin */}
      <circle cx="80" cy="58" r="10" fill="var(--price)" className="journey-pulse" />
      <text x="80" y="62" textAnchor="middle" fontSize="10" fill="var(--accent-ink)">
        ₹
      </text>
    </svg>
  );
}

function SceneFactory({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      {/* Building */}
      <path d="M20 78V40l24-12 24 12v38" fill="var(--card)" stroke="var(--border)" />
      <rect x="68" y="34" width="56" height="44" fill="var(--card)" stroke="var(--border)" />
      <rect x="78" y="44" width="12" height="12" fill="var(--accent)" opacity="0.35" className="journey-blink" />
      <rect x="98" y="44" width="12" height="12" fill="var(--accent)" opacity="0.2" className="journey-blink-delay" />
      {/* Chimney smoke */}
      <rect x="40" y="18" width="8" height="16" fill="var(--muted)" opacity="0.4" />
      <circle cx="44" cy="14" r="5" fill="var(--muted)" opacity="0.25" className="journey-smoke" />
      <circle cx="48" cy="8" r="4" fill="var(--muted)" opacity="0.18" className="journey-smoke-delay" />
      {/* Gear */}
      <circle cx="96" cy="68" r="10" fill="none" stroke="var(--accent)" strokeWidth="3" className="journey-spin" />
      <circle cx="96" cy="68" r="3" fill="var(--accent)" />
      {/* Worker */}
      <g className="journey-bob">
        <circle cx="136" cy="52" r="6" fill="var(--text)" opacity="0.85" />
        <path d="M132 60v16" stroke="var(--text)" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function SceneQc({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      <rect x="42" y="22" width="76" height="56" rx="6" fill="var(--card)" stroke="var(--border)" />
      <path d="M56 40h48M56 50h40M56 60h44" stroke="var(--muted)" strokeWidth="2" />
      {/* Check mark draw */}
      <path
        d="M58 48l10 10 22-24"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="journey-check"
      />
      <g className="journey-bob">
        <circle cx="128" cy="36" r="7" fill="var(--text)" opacity="0.85" />
        <path d="M122 46c2 14 6 18 6 18" stroke="var(--text)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

function SceneTruck({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      <path d="M10 78h140" stroke="var(--border)" strokeWidth="2" />
      <g className="journey-drive">
        {/* Cab */}
        <path d="M70 58h30l12 14H70z" fill="var(--accent)" />
        <rect x="78" y="62" width="14" height="8" rx="1" fill="var(--card)" opacity="0.7" />
        {/* Trailer */}
        <rect x="28" y="50" width="44" height="22" rx="3" fill="var(--card)" stroke="var(--border)" />
        <rect x="34" y="56" width="14" height="10" rx="1" fill="var(--price)" opacity="0.5" />
        <rect x="52" y="56" width="14" height="10" rx="1" fill="var(--accent)" opacity="0.35" />
        {/* Wheels */}
        <circle cx="40" cy="74" r="6" fill="var(--text)" className="journey-wheel" />
        <circle cx="86" cy="74" r="6" fill="var(--text)" className="journey-wheel" />
        <circle cx="40" cy="74" r="2.5" fill="var(--card)" />
        <circle cx="86" cy="74" r="2.5" fill="var(--card)" />
      </g>
      {/* Dust */}
      <circle cx="22" cy="76" r="2" fill="var(--muted)" opacity="0.35" className="journey-dust" />
      <circle cx="16" cy="78" r="1.5" fill="var(--muted)" opacity="0.25" className="journey-dust-delay" />
    </svg>
  );
}

function SceneDelivery({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      {/* Site building */}
      <path
        d="M112 78V46l18-12 18 12v32"
        fill="var(--card)"
        stroke="var(--border)"
      />
      <rect
        x="126"
        y="56"
        width="10"
        height="22"
        fill="var(--accent)"
        opacity="0.35"
      />
      <path d="M8 78h144" stroke="var(--border)" strokeWidth="2" />
      {/* Truck arriving */}
      <g className="journey-drive">
        <rect
          x="18"
          y="48"
          width="40"
          height="20"
          rx="3"
          fill="var(--card)"
          stroke="var(--border)"
        />
        <path d="M58 54h22l8 14H58z" fill="var(--accent)" />
        <rect
          x="64"
          y="58"
          width="10"
          height="6"
          rx="1"
          fill="var(--card)"
          opacity="0.7"
        />
        <circle cx="30" cy="72" r="5" fill="var(--text)" className="journey-wheel" />
        <circle cx="70" cy="72" r="5" fill="var(--text)" className="journey-wheel" />
        <circle cx="30" cy="72" r="2" fill="var(--card)" />
        <circle cx="70" cy="72" r="2" fill="var(--card)" />
      </g>
      {/* Unloading crate */}
      <rect
        x="88"
        y="58"
        width="16"
        height="14"
        rx="2"
        fill="var(--price)"
        opacity="0.65"
        className="journey-bob"
      />
    </svg>
  );
}

function SceneInstall({ className }: SceneProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      <rect width="160" height="100" fill="var(--raised)" rx="12" />
      {/* Interior wall */}
      <rect
        x="12"
        y="18"
        width="136"
        height="60"
        rx="4"
        fill="var(--card)"
        stroke="var(--border)"
      />
      {/* Installed furniture */}
      <rect
        x="28"
        y="48"
        width="44"
        height="22"
        rx="3"
        fill="var(--price)"
        opacity="0.55"
      />
      <rect
        x="36"
        y="38"
        width="28"
        height="12"
        rx="2"
        fill="var(--accent)"
        opacity="0.4"
      />
      {/* Installer with tool */}
      <g className="journey-bob">
        <circle cx="108" cy="40" r="7" fill="var(--text)" opacity="0.85" />
        <path
          d="M102 50c2 16 6 20 6 20s4-6 6-16"
          fill="none"
          stroke="var(--text)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M114 54l14-8"
          className="journey-arm"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      {/* Check badge */}
      <circle
        cx="138"
        cy="28"
        r="10"
        fill="var(--accent)"
        className="journey-pulse"
      />
      <path
        d="M133 28l3.5 3.5 7-8"
        fill="none"
        stroke="var(--accent-ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 78h136" stroke="var(--border)" strokeWidth="2" />
    </svg>
  );
}
