import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import { SectionPill, TopBrandBar } from "../components/SharedUI";

export const Scene6MoMo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.white,
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <TopBrandBar />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          height: "100%",
          padding: "64px 100px 130px 100px",
          gap: 34,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <SectionPill label="SẴN SÀNG TÍCH HỢP VÍ MOMO & LIVE PRODUCTION" delay={0} />
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: 60,
              fontWeight: 800,
              color: COLORS.navy,
              lineHeight: 1.14,
              letterSpacing: "-0.02em",
            }}
          >
            Nhúng vào Ví MoMo chỉ qua <span style={{ color: COLORS.pink }}>1 API duy nhất</span>
          </h2>
        </div>

        {/* MoMo and platform card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            padding: "38px 48px",
            backgroundColor: COLORS.bg,
            border: `2px solid ${COLORS.border}`,
            borderRadius: 30,
            boxShadow: "0 16px 38px rgba(15,23,42,0.06)",
          }}
        >
          <div
            style={{
              padding: "24px 40px",
              borderRadius: 22,
              backgroundColor: COLORS.white,
              border: `1.5px solid ${COLORS.borderPink}`,
              color: COLORS.pinkDark,
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            Ví MoMo
          </div>
          <span style={{ fontSize: 40, fontWeight: 700, color: COLORS.muted }}>+</span>
          <div
            style={{
              padding: "24px 40px",
              borderRadius: 22,
              backgroundColor: COLORS.navy,
              color: COLORS.white,
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            KinShield
          </div>
        </div>

        <div style={{ textAlign: "center", fontSize: 28, fontWeight: 700, color: COLORS.slate }}>
          Android + Web · Tích hợp qua 1 API
        </div>
      </div>
    </AbsoluteFill>
  );
};
