interface CoinPlaceholderProps {
  denomination: string;
  year: number;
  material?: string;
  size?: number;
  type?: "coin" | "banknote";
}

function getMaterialColors(material?: string, type?: "coin" | "banknote"): {
  outer: string;
  inner: string;
  text: string;
} {
  if (type === "banknote") {
    return { outer: "#1a2e1a", inner: "#2d4a2d", text: "#4ade80" };
  }
  if (!material) return { outer: "#1a1a2e", inner: "#2d2d4a", text: "#8888a0" };

  const m = material.toLowerCase();
  if (m.includes("gold")) return { outer: "#2e2000", inner: "#4a3500", text: "#d4af37" };
  if (m.includes("silver")) return { outer: "#1a1e22", inner: "#2d3640", text: "#c0c8d0" };
  if (m.includes("copper") || m.includes("bronze")) return { outer: "#2e1a00", inner: "#4a2e00", text: "#cd7f32" };
  if (m.includes("nickel")) return { outer: "#1a1e22", inner: "#2d3640", text: "#a0a8b0" };
  return { outer: "#1a1a2e", inner: "#2a2a3e", text: "#8888a0" };
}

export function CoinPlaceholder({
  denomination,
  year,
  material,
  size = 160,
  type = "coin",
}: CoinPlaceholderProps) {
  const colors = getMaterialColors(material, type);
  const shortDenom = denomination.length > 10 ? denomination.slice(0, 8) + "…" : denomination;

  if (type === "banknote") {
    return (
      <svg
        width={size}
        height={size * 0.6}
        viewBox="0 0 160 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
      >
        <rect width="160" height="96" rx="6" fill={colors.outer} />
        <rect x="6" y="6" width="148" height="84" rx="4" fill={colors.inner} stroke={colors.text} strokeWidth="0.5" strokeOpacity="0.3" />
        <rect x="12" y="12" width="136" height="72" rx="3" fill="none" stroke={colors.text} strokeWidth="0.3" strokeOpacity="0.2" />
        <text x="80" y="44" textAnchor="middle" fill={colors.text} fontSize="10" fontWeight="700" fontFamily="monospace" opacity="0.9">{shortDenom}</text>
        <text x="80" y="60" textAnchor="middle" fill={colors.text} fontSize="8" fontFamily="monospace" opacity="0.6">{year}</text>
      </svg>
    );
  }

  const r = size / 2 - 2;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id={`cg-${year}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor={colors.inner} />
          <stop offset="100%" stopColor={colors.outer} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={`url(#cg-${year})`} />
      <circle cx={cx} cy={cy} r={r} stroke={colors.text} strokeWidth="1" strokeOpacity="0.3" fill="none" />
      <circle cx={cx} cy={cy} r={r - 8} stroke={colors.text} strokeWidth="0.5" strokeOpacity="0.2" fill="none" />
      <text x={cx} y={cy + 4} textAnchor="middle" fill={colors.text} fontSize={size * 0.14} fontWeight="700" fontFamily="system-ui, sans-serif" opacity="0.85">
        {shortDenom}
      </text>
      <text x={cx} y={cy + size * 0.22} textAnchor="middle" fill={colors.text} fontSize={size * 0.085} fontFamily="monospace" opacity="0.5">
        {year}
      </text>
    </svg>
  );
}
