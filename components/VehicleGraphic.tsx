import type { BodyStyle } from "@/lib/types";

interface Shape {
  bodyX1: number;
  bodyX2: number;
  bodyY1: number;
  roofX1: number;
  roofX2: number;
  peakY: number;
  leanFront: number;
  leanRear: number;
  hasBed?: boolean;
  cabRoofX2?: number;
  noRoof?: boolean;
  slidingDoor?: boolean;
}

const BODY_Y2 = 150;

const SHAPES: Record<BodyStyle, Shape> = {
  Sedan: {
    bodyX1: 50,
    bodyX2: 350,
    bodyY1: 90,
    roofX1: 140,
    roofX2: 270,
    peakY: 48,
    leanFront: 34,
    leanRear: 46,
  },
  SUV: {
    bodyX1: 45,
    bodyX2: 355,
    bodyY1: 80,
    roofX1: 120,
    roofX2: 290,
    peakY: 40,
    leanFront: 20,
    leanRear: 20,
  },
  Truck: {
    bodyX1: 50,
    bodyX2: 360,
    bodyY1: 90,
    roofX1: 150,
    roofX2: 235,
    peakY: 46,
    leanFront: 26,
    leanRear: 10,
    hasBed: true,
    cabRoofX2: 235,
  },
  Minivan: {
    bodyX1: 45,
    bodyX2: 355,
    bodyY1: 82,
    roofX1: 95,
    roofX2: 310,
    peakY: 42,
    leanFront: 14,
    leanRear: 10,
    slidingDoor: true,
  },
  Coupe: {
    bodyX1: 55,
    bodyX2: 345,
    bodyY1: 92,
    roofX1: 165,
    roofX2: 255,
    peakY: 50,
    leanFront: 30,
    leanRear: 55,
  },
  Convertible: {
    bodyX1: 55,
    bodyX2: 345,
    bodyY1: 92,
    roofX1: 165,
    roofX2: 255,
    peakY: 50,
    leanFront: 30,
    leanRear: 55,
    noRoof: true,
  },
  Hatchback: {
    bodyX1: 70,
    bodyX2: 330,
    bodyY1: 90,
    roofX1: 155,
    roofX2: 255,
    peakY: 52,
    leanFront: 26,
    leanRear: 30,
  },
};

function darken(hex: string, amount: number): string {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  const r = Math.max(0, ((num >> 16) & 255) - amount);
  const g = Math.max(0, ((num >> 8) & 255) - amount);
  const b = Math.max(0, (num & 255) - amount);
  return `rgb(${r}, ${g}, ${b})`;
}

interface VehicleGraphicProps {
  bodyStyle: BodyStyle;
  colorHex: string;
  className?: string;
  badgeLabel?: string;
}

export default function VehicleGraphic({
  bodyStyle,
  colorHex,
  className = "",
  badgeLabel,
}: VehicleGraphicProps) {
  const s = SHAPES[bodyStyle] ?? SHAPES.Sedan;
  const uid = `${bodyStyle}-${colorHex.replace("#", "")}`;
  const wheelY = BODY_Y2;
  const wheelR = bodyStyle === "SUV" || bodyStyle === "Truck" ? 27 : 24;
  const wheel1X = s.bodyX1 + 58;
  const wheel2X = s.bodyX2 - 58;
  const bodyColor = colorHex;
  const bodyShade = darken(colorHex, 35);
  const windowFill = "rgba(244, 245, 247, 0.9)";

  const roofPoints = `${s.roofX1},${s.bodyY1} ${s.roofX1 + s.leanFront},${s.peakY} ${
    s.roofX2 - s.leanRear
  },${s.peakY} ${s.roofX2},${s.bodyY1}`;

  const windowPoints = `${s.roofX1 + 16},${s.bodyY1 - 4} ${s.roofX1 + s.leanFront + 8},${
    s.peakY + 9
  } ${s.roofX2 - s.leanRear - 8},${s.peakY + 9} ${s.roofX2 - 16},${s.bodyY1 - 4}`;

  return (
    <svg
      viewBox="0 0 400 190"
      className={className}
      role="img"
      aria-label={badgeLabel ?? `${bodyStyle} illustration`}
    >
      <defs>
        <radialGradient id={`plate-${uid}`} cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eef0f3" />
        </radialGradient>
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bodyColor} />
          <stop offset="100%" stopColor={bodyShade} />
        </linearGradient>
      </defs>

      <rect width="400" height="190" fill={`url(#plate-${uid})`} />
      <path
        d="M0 190 L0 160 L400 160 L400 190 Z"
        fill="rgba(10,12,16,0.05)"
      />
      <ellipse
        cx={(s.bodyX1 + s.bodyX2) / 2}
        cy="172"
        rx={(s.bodyX2 - s.bodyX1) / 2 + 6}
        ry="9"
        fill="rgba(10,12,16,0.18)"
      />

      {s.hasBed && s.cabRoofX2 && (
        <>
          <rect
            x={s.cabRoofX2}
            y={s.bodyY1 - 12}
            width={s.bodyX2 - 18 - s.cabRoofX2}
            height="12"
            fill="none"
            stroke={bodyShade}
            strokeWidth="3"
          />
          <line
            x1={s.cabRoofX2 + 6}
            y1={s.bodyY1}
            x2={s.cabRoofX2 + 6}
            y2={s.bodyY1 - 12}
            stroke={bodyShade}
            strokeWidth="3"
          />
        </>
      )}

      {!s.noRoof && (
        <>
          <polygon points={roofPoints} fill={`url(#body-${uid})`} stroke={bodyShade} strokeWidth="2" />
          <polygon points={windowPoints} fill={windowFill} />
        </>
      )}
      {s.noRoof && (
        <>
          <polyline
            points={`${s.roofX1},${s.bodyY1} ${s.roofX1 + s.leanFront},${s.peakY + 14} ${
              s.roofX1 + s.leanFront + 30
            },${s.peakY + 14}`}
            fill="none"
            stroke={bodyShade}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x={s.roofX2 - s.leanRear - 30}
            y={s.peakY + 30}
            width="34"
            height="18"
            rx="4"
            fill={bodyShade}
          />
        </>
      )}

      {s.slidingDoor && (
        <line
          x1={(s.bodyX1 + s.bodyX2) / 2 + 10}
          y1={s.bodyY1}
          x2={(s.bodyX1 + s.bodyX2) / 2 + 10}
          y2={BODY_Y2}
          stroke={bodyShade}
          strokeWidth="2"
          opacity="0.6"
        />
      )}

      <rect
        x={s.bodyX1}
        y={s.bodyY1}
        width={s.bodyX2 - s.bodyX1}
        height={BODY_Y2 - s.bodyY1}
        rx="16"
        fill={`url(#body-${uid})`}
        stroke={bodyShade}
        strokeWidth="2"
      />

      <rect x={s.bodyX1 + 6} y={s.bodyY1 + 18} width="14" height="9" rx="3" fill="var(--color-volt)" />
      <rect x={s.bodyX2 - 20} y={s.bodyY1 + 18} width="14" height="9" rx="3" fill="var(--color-signal)" />

      <circle cx={wheel1X} cy={wheelY} r={wheelR} fill="var(--color-ink)" />
      <circle cx={wheel1X} cy={wheelY} r={wheelR - 13} fill="#3a3f4a" />
      <circle cx={wheel2X} cy={wheelY} r={wheelR} fill="var(--color-ink)" />
      <circle cx={wheel2X} cy={wheelY} r={wheelR - 13} fill="#3a3f4a" />
    </svg>
  );
}
