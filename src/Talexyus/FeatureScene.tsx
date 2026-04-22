import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY } from "./constants";

type Props = {
  readonly index: number;
  readonly total: number;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
};

export const FeatureScene: React.FC<Props> = ({
  index,
  total,
  title,
  description,
  icon,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardProgress = spring({
    frame,
    fps,
    config: { damping: 180, mass: 0.9 },
  });
  const contentProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 200, mass: 1 },
  });

  const cardY = interpolate(cardProgress, [0, 1], [60, 0]);

  const fadeOut = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames - 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        padding: "0 160px",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONT_FAMILY,
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: 8,
          textTransform: "uppercase",
          color: COLORS.accent,
          opacity: contentProgress,
        }}
      >
        What we offer · {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>

      <div
        style={{
          width: 1280,
          padding: "72px 80px",
          borderRadius: 36,
          background: COLORS.cardBg,
          border: `1px solid ${COLORS.cardBorder}`,
          backdropFilter: "blur(12px)",
          boxShadow: "0 30px 80px rgba(6,10,30,0.55)",
          transform: `translateY(${cardY}px)`,
          opacity: cardProgress,
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 28,
            background: `linear-gradient(135deg, ${COLORS.gradientStart} 0%, ${COLORS.gradientMid} 60%, ${COLORS.gradientEnd} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 68,
            boxShadow: "0 20px 60px rgba(124,58,237,0.45)",
          }}
        >
          {icon}
        </div>

        <h2
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 800,
            fontSize: 76,
            color: COLORS.textPrimary,
            margin: 0,
            letterSpacing: -1,
            opacity: contentProgress,
            transform: `translateY(${interpolate(contentProgress, [0, 1], [20, 0])}px)`,
          }}
        >
          {title}
        </h2>

        <p
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 400,
            fontSize: 32,
            lineHeight: 1.5,
            color: COLORS.textMuted,
            margin: 0,
            maxWidth: 1000,
            opacity: interpolate(contentProgress, [0.3, 1], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {description}
        </p>
      </div>
    </AbsoluteFill>
  );
};
