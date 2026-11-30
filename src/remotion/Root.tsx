import { Composition } from "remotion";
import { KinShieldPromo } from "./KinShieldPromo/KinShieldPromo";
import {
  PROMO_FPS,
  PROMO_HEIGHT,
  PROMO_TOTAL_FRAMES,
  PROMO_WIDTH,
} from "./KinShieldPromo/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KinShieldPromo"
        component={KinShieldPromo}
        durationInFrames={PROMO_TOTAL_FRAMES}
        fps={PROMO_FPS}
        width={PROMO_WIDTH}
        height={PROMO_HEIGHT}
      />
    </>
  );
};
