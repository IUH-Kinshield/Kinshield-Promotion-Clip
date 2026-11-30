import { z } from "zod";
import {
  PROMO_FPS,
  PROMO_HEIGHT,
  PROMO_TOTAL_FRAMES,
  PROMO_WIDTH,
} from "../src/remotion/KinShieldPromo/theme";

export const COMP_NAME = "KinShieldPromo";

export const CompositionProps = z.object({
  title: z.string(),
});

export const defaultMyCompProps: z.infer<typeof CompositionProps> = {
  title: "KinShield — Khiên Gia Đình",
};

export const DURATION_IN_FRAMES = PROMO_TOTAL_FRAMES;
export const VIDEO_WIDTH = PROMO_WIDTH;
export const VIDEO_HEIGHT = PROMO_HEIGHT;
export const VIDEO_FPS = PROMO_FPS;
