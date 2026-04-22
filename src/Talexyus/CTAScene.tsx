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

type Props = {
  readonly url: string;
  readonly cta: string;
};

export const CTAScene: React.FC<Props> = ({ url, cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headline = spring({
    frame: frame - 4,
    fps,
    config: { damping: 180, mass: 0.9 },
  });
  const urlProgress = spring({
    frame: frame - 22,
    fps,
    config: { damping: 200, mass: 1 },
  });
  const buttonProgress = spring({
    frame: frame - 42,
    fps,
    config: { damping: 200, mass: 1 },
  });

  const pulse = interpolate(
    Math.sin((frame - 42) / 7),
    [-1, 1],
    [0.97, 1.03],
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 48,
        padding: "0 160px",
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(headline, [0, 1], [0.6, 1])})`,
          opacity: headline,
        }}
      >
        <BrandMark size={140} />
      </div>

      <h1
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 800,
          fontSize: 92,
          color: COLORS.textPrimary,
          textAlign: "center",
          margin: 0,
          letterSpacing: -1,
          opacity: headline,
          transform: `translateY(${interpolate(headline, [0, 1], [30, 0])}px)`,
        }}
      >
        {cta}
      </h1>

      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 500,
          fontSize: 34,
          color: COLORS.textMuted,
          letterSpacing: 2,
          opacity: urlProgress,
          transform: `translateY(${interpolate(urlProgress, [0, 1], [20, 0])}px)`,
        }}
      >
        Visit us online
      </div>

      <div
        style={{
          padding: "28px 72px",
          borderRadius: 999,
          background: `linear-gradient(90deg, ${COLORS.gradientStart} 0%, ${COLORS.gradientMid} 50%, ${COLORS.gradientEnd} 100%)`,
          fontFamily: FONT_FAMILY,
          fontWeight: 700,
          fontSize: 44,
          color: COLORS.textPrimary,
          letterSpacing: 1,
          boxShadow: "0 20px 80px rgba(124,58,237,0.55)",
          transform: `scale(${buttonProgress * pulse})`,
          opacity: buttonProgress,
        }}
      >
        {url}
      </div>
    </AbsoluteFill>
  );
};
