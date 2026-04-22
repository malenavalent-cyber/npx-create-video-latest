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
  readonly headline: string;
  readonly subline: string;
};

export const TaglineScene: React.FC<Props> = ({ headline, subline }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headlineProgress = spring({
    frame: frame - 4,
    fps,
    config: { damping: 180, mass: 0.9 },
  });
  const sublineProgress = spring({
    frame: frame - 22,
    fps,
    config: { damping: 200, mass: 1 },
  });

  const headlineX = interpolate(headlineProgress, [0, 1], [-80, 0]);
  const sublineX = interpolate(sublineProgress, [0, 1], [80, 0]);

  const accentWidth = interpolate(frame, [8, 36], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
        gap: 32,
        padding: "0 180px",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          width: accentWidth,
          height: 6,
          borderRadius: 3,
          background: `linear-gradient(90deg, ${COLORS.gradientStart}, ${COLORS.gradientMid}, ${COLORS.gradientEnd})`,
          alignSelf: "center",
        }}
      />

      <h1
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.1,
          color: COLORS.textPrimary,
          textAlign: "center",
          margin: 0,
          transform: `translateX(${headlineX}px)`,
          opacity: headlineProgress,
          letterSpacing: -1,
        }}
      >
        {headline}
      </h1>

      <p
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 400,
          fontSize: 38,
          lineHeight: 1.45,
          color: COLORS.textMuted,
          textAlign: "center",
          margin: 0,
          maxWidth: 1300,
          transform: `translateX(${sublineX}px)`,
          opacity: sublineProgress,
        }}
      >
        {subline}
      </p>
    </AbsoluteFill>
  );
};
