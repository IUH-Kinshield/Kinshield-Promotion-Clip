import { loadFont } from "@remotion/google-fonts/BeVietnamPro";

export const { fontFamily: FONT_FAMILY } = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "vietnamese"],
});

// Strict 4-color KinShield Executive Palette (matches Pitch Deck)
export const COLORS = {
  white: "#FFFFFF",
  bg: "#F8FAFC",
  surface: "#F1F5F9",
  border: "#E2E8F0",
  borderPink: "#F3B7D8",
  navy: "#0F172A",
  navyMid: "#1E293B",
  slate: "#334155",
  muted: "#64748B",
  pink: "#D82D8B",
  pinkDark: "#A50064",
  pinkSoft: "#FDF2F8",
  pinkPill: "#FCE7F3",
  // Restrained semantic Wine Red ONLY for real scam/block alerts
  red: "#BE123C",
  redSoft: "#FFF1F2",
  redBorder: "#FECDD3",
} as const;

export const PROMO_FPS = 30;
export const PROMO_WIDTH = 1920;
export const PROMO_HEIGHT = 1080;

// Exact scene durations synced to generated Vietnamese TTS narration (durations.json)
// Total TransitionSeries overlap = 6 transitions * 15 frames = 90 frames
export const TRANSITION_FRAMES = 15;

export const SCENE_DURATIONS = {
  scene1Hook: 350, // audio 326f (10.85s) + breathing room
  scene2Intro: 340, // audio 315f (10.49s) + breathing room
  scene3Layer1: 480, // audio 453f (15.07s) + breathing room
  scene4Layer2: 540, // narrator 317f + pause 15f + in-app alert 188f = 520f + 20f
  scene5Layer3: 475, // audio 441f (14.69s) + breathing room
  scene6MoMo: 355, // audio 329f (10.94s) + breathing room
  scene7Outro: 360, // audio 317f (10.54s) + clean ending hold
} as const;

export const PROMO_TOTAL_FRAMES =
  SCENE_DURATIONS.scene1Hook +
  SCENE_DURATIONS.scene2Intro +
  SCENE_DURATIONS.scene3Layer1 +
  SCENE_DURATIONS.scene4Layer2 +
  SCENE_DURATIONS.scene5Layer3 +
  SCENE_DURATIONS.scene6MoMo +
  SCENE_DURATIONS.scene7Outro -
  6 * TRANSITION_FRAMES; // 2810 frames (~93.67s)
