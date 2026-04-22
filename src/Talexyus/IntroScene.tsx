import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandMark } from "./BrandMark";
import { COLORS, FONT_FAMILY } from "./constants";

const BRAND = "TALEXYUS";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const letters = BRAND.split("");

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames - 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 48,
        opacity: fadeOut,
      }}
    >
      <BrandMark size={200} />

      <div
        style={{
          display: "flex",
          gap: 6,
          fontFamily: FONT_FAMILY,
          fontWeight: 800,
          fontSize: 120,
          letterSpacing: 8,
          color: COLORS.textPrimary,
        }}
      >
        {letters.map((letter, i) => {
          const delay = 10 + i * 3;
          const progress = spring({
            frame: frame - delay,
            fps,
            config: { damping: 200, mass: 0.8 },
          });
          const y = interpolate(progress, [0, 1], [40, 0]);
          return (
            <span
              key={`${letter}-${i}`}
              style={{
                display: "inline-block",
                transform: `translateY(${y}px)`,
                opacity: progress,
                textShadow: "0 10px 60px rgba(124,58,237,0.55)",
              }}
            >
              {letter}
            </span>
          );
        })}
      </div>

      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 500,
          fontSize: 28,
          letterSpacing: 10,
          textTransform: "uppercase",
          color: COLORS.accent,
          opacity: interpolate(frame, [40, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Presenting
      </div>
    </AbsoluteFill>
  );
};
