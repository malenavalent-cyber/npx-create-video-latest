import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./constants";

type Props = {
  readonly size?: number;
};

export const BrandMark: React.FC<Props> = ({ size = 160 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = spring({
    frame,
    fps,
    config: { damping: 120, mass: 0.6 },
  });

  const rotation = interpolate(frame, [0, 300], [0, 360]);
  const dashProgress = spring({
    frame,
    fps,
    config: { damping: 200, mass: 1.2 },
  });

  const strokeLength = 2 * Math.PI * 70;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{
        transform: `scale(${reveal})`,
        filter: "drop-shadow(0 0 40px rgba(124,58,237,0.45))",
      }}
    >
      <defs>
        <linearGradient id="brand-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.gradientStart} />
          <stop offset="50%" stopColor={COLORS.gradientMid} />
          <stop offset="100%" stopColor={COLORS.gradientEnd} />
        </linearGradient>
        <linearGradient id="brand-inner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.gradientEnd} />
          <stop offset="100%" stopColor={COLORS.gradientMid} />
        </linearGradient>
      </defs>
      <g style={{ transformOrigin: "100px 100px", transform: `rotate(${rotation}deg)` }}>
        <circle
          cx={100}
          cy={100}
          r={70}
          fill="none"
          stroke="url(#brand-grad)"
          strokeWidth={6}
          strokeDasharray={strokeLength}
          strokeDashoffset={strokeLength - strokeLength * dashProgress}
          strokeLinecap="round"
        />
      </g>
      <g
        style={{
          transformOrigin: "100px 100px",
          transform: `rotate(${-rotation * 0.6}deg)`,
        }}
      >
        <circle
          cx={100}
          cy={100}
          r={46}
          fill="none"
          stroke="url(#brand-inner)"
          strokeWidth={3}
          strokeDasharray={`${strokeLength / 6} ${strokeLength / 12}`}
          opacity={0.75}
        />
      </g>
      <polygon
        points="100,62 136,122 64,122"
        fill="url(#brand-inner)"
        opacity={reveal}
        style={{ transformOrigin: "100px 100px" }}
      />
      <circle cx={100} cy={100} r={8} fill={COLORS.textPrimary} opacity={reveal} />
    </svg>
  );
};
