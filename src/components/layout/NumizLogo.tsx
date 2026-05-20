import Link from "next/link";

export function NumizLogo({ size = "default" }: { size?: "default" | "sm" }) {
  const iconSize = size === "sm" ? 28 : 34;
  return (
    <Link href="/" className="flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="17,2 30,9.5 30,24.5 17,32 4,24.5 4,9.5"
          fill="#0a0a0f"
          stroke="#d4af37"
          strokeWidth="1.5"
        />
        <polygon
          points="17,5 27,10.5 27,23.5 17,29 7,23.5 7,10.5"
          fill="none"
          stroke="#d4af3740"
          strokeWidth="0.5"
        />
        <text
          x="17"
          y="22"
          textAnchor="middle"
          fill="#d4af37"
          fontSize="13"
          fontWeight="700"
          fontFamily="system-ui, sans-serif"
          letterSpacing="-0.5"
        >
          N
        </text>
      </svg>
      {size !== "sm" && (
        <span
          style={{
            color: "#f0f0f5",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "0.22em",
            lineHeight: 1,
          }}
        >
          NUMIZ
        </span>
      )}
    </Link>
  );
}
