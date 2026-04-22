export const FONT_FAMILY =
  "Inter, SF Pro Display, SF Pro Text, Helvetica, Arial, sans-serif";

export const COLORS = {
  bgDeep: "#05070F",
  bgMid: "#0B1226",
  bgAccent: "#1A1040",
  gradientStart: "#3B82F6",
  gradientMid: "#7C3AED",
  gradientEnd: "#06B6D4",
  textPrimary: "#FFFFFF",
  textMuted: "#A6B0CF",
  accent: "#22D3EE",
  cardBg: "rgba(255, 255, 255, 0.06)",
  cardBorder: "rgba(255, 255, 255, 0.14)",
};

export const SCENE_DURATIONS = {
  intro: 90,
  tagline: 90,
  feature: 90,
  cta: 120,
};

export const FEATURE_COUNT = 3;

export const TOTAL_DURATION =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.tagline +
  SCENE_DURATIONS.feature * FEATURE_COUNT +
  SCENE_DURATIONS.cta;
