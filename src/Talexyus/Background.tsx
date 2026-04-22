import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "./constants";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();

  const drift = interpolate(frame, [0, 600], [0, 40]);
  const pulse = interpolate(
    frame % 180,
    [0, 90, 180],
    [0.9, 1.05, 0.9],
  );

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 30% 30%, ${COLORS.bgAccent} 0%, ${COLORS.bgMid} 45%, ${COLORS.bgDeep} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${70 + drift / 4}% ${60 - drift / 6}%, rgba(124,58,237,0.35) 0%, rgba(59,130,246,0.12) 40%, transparent 70%)`,
          transform: `scale(${pulse})`,
          filter: "blur(40px)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${20 - drift / 6}% ${80 + drift / 8}%, rgba(6,182,212,0.25) 0%, transparent 55%)`,
          filter: "blur(60px)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.35,
        }}
      />
    </AbsoluteFill>
  );
};
