"use client";

import { Player } from "@remotion/player";
import type { NextPage } from "next";
import {
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "../../types/constants";
import { KinShieldPromo } from "../remotion/KinShieldPromo/KinShieldPromo";

const Home: NextPage = () => {
  return (
    <main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6 py-10">
      <div className="w-full max-w-5xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-[#D82D8B]">
              MoMo TechDay 2026 · IUH 18ATT (TD26-AQSHVD)
            </p>
            <h1 className="text-2xl font-extrabold text-[#0F172A]">
              KinShield — Video Quảng Bá Chính Thức (Full HD 1080p)
            </h1>
          </div>
          <span className="text-sm font-semibold text-[#64748B]">
            {`${VIDEO_WIDTH} × ${VIDEO_HEIGHT} · ${VIDEO_FPS} fps · ~${Math.ceil(DURATION_IN_FRAMES / VIDEO_FPS)} giây`}
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-2xl border border-[#E2E8F0] bg-black">
          <Player
            component={KinShieldPromo}
            durationInFrames={DURATION_IN_FRAMES}
            fps={VIDEO_FPS}
            compositionHeight={VIDEO_HEIGHT}
            compositionWidth={VIDEO_WIDTH}
            style={{ width: "100%" }}
            controls
            autoPlay
            loop
          />
        </div>
      </div>
    </main>
  );
};

export default Home;
