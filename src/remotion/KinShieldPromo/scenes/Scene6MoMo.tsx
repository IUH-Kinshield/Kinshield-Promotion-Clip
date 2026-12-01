import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import { SectionPill, SubtitleBar, TopBrandBar } from "../components/SharedUI";

const NODES = [
  {
    step: "1. ỨNG DỤNG",
    title: "Ví MoMo / KinShield App",
    sub: "Android + Web · Mini App",
    points: ["Người lớn tuổi bấm Chuyển tiền", "Giao diện chữ lớn quen thuộc"],
    highlight: false,
    delay: 28,
  },
  {
    step: "2. MÁY CHỦ LÕI",
    title: "KinShield-Core (NestJS)",
    sub: "POST /co-sign · < 150ms",
    points: ["Khóa lệnh 180s trên Redis", "Tách 2 kênh riêng tư · ACID Postgres"],
    highlight: true,
    delay: 64,
  },
  {
    step: "3. ĐỘNG CƠ AI",
    title: "KinShield-AI (FastAPI)",
    sub: "Claude AI + Qdrant RAG",
    points: ["Pháp y ảnh Bill ELA & VietQR", "Voice AI tiếng Việt + Edge-TTS"],
    highlight: false,
    delay: 100,
  },
];

const PROOFS = [
  { value: "www.kinshield.click", label: "Đã triển khai Live Production" },
  { value: "95% Benchmark", label: "100 ca thực tế · 100% Ảnh & Cuộc gọi" },
  { value: "10M+ Gia đình", label: "Sẵn sàng mở rộng qua B2B2C MoMo" },
];

export const Scene6MoMo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const packetPos = (frame % 45) / 45;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.white,
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <TopBrandBar />

      <Sequence from={6}>
        <Audio src={staticFile("audio/scene6_momo.mp3")} volume={1} />
      </Sequence>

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

        {/* 3 Connected Architecture Nodes */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          {NODES.map((node, idx) => {
            const p = spring({
              frame: Math.max(0, frame - node.delay),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            return (
              <React.Fragment key={node.title}>
                <div
                  style={{
                    flex: 1,
                    backgroundColor: node.highlight ? COLORS.pinkSoft : COLORS.bg,
                    border: `2px solid ${node.highlight ? COLORS.pink : COLORS.border}`,
                    borderRadius: 28,
                    padding: "30px 30px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                    boxShadow: node.highlight
                      ? "0 20px 44px rgba(216,45,139,0.14)"
                      : "0 12px 28px rgba(15,23,42,0.05)",
                    opacity: interpolate(p, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(p, [0, 1], [34, 0])}px`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: COLORS.pinkDark,
                    }}
                  >
                    {node.step}
                  </span>
                  <div style={{ fontSize: 29, fontWeight: 800, color: COLORS.navy }}>
                    {node.title}
                  </div>
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: node.highlight ? COLORS.pinkDark : COLORS.slate,
                    }}
                  >
                    {node.sub}
                  </div>
                  <div
                    style={{
                      height: 1.5,
                      backgroundColor: node.highlight ? COLORS.borderPink : COLORS.border,
                      margin: "6px 0",
                    }}
                  />
                  {node.points.map((pt) => (
                    <div
                      key={pt}
                      style={{
                        fontSize: 20,
                        color: COLORS.slate,
                        lineHeight: 1.4,
                      }}
                    >
                      • {pt}
                    </div>
                  ))}
                </div>

                {/* Animated Connector Arrow */}
                {idx < 2 && (
                  <div
                    style={{
                      width: 72,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: COLORS.pinkDark,
                      }}
                    >
                      {idx === 0 ? "HTTPS" : "REST"}
                    </span>
                    <div
                      style={{
                        position: "relative",
                        width: 64,
                        height: 6,
                        borderRadius: 999,
                        backgroundColor: COLORS.pinkPill,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: `${packetPos * 100 - 25}%`,
                          width: 24,
                          height: 6,
                          borderRadius: 999,
                          backgroundColor: COLORS.pink,
                        }}
                      />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 3 Live Proof Metrics */}
        <div style={{ display: "flex", gap: 26, marginTop: 6 }}>
          {PROOFS.map((pf, i) => {
            const p = spring({
              frame: Math.max(0, frame - (145 + i * 22)),
              fps,
              config: { damping: 18, stiffness: 160 },
            });
            return (
              <div
                key={pf.value}
                style={{
                  flex: 1,
                  backgroundColor: COLORS.navy,
                  color: COLORS.white,
                  borderRadius: 24,
                  padding: "24px 30px",
                  opacity: interpolate(p, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(p, [0, 1], [24, 0])}px`,
                }}
              >
                <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.pinkPill }}>
                  {pf.value}
                </div>
                <div style={{ fontSize: 20, color: "#CBD5E1", marginTop: 4 }}>
                  {pf.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SubtitleBar
        lines={[
          {
            start: 8,
            end: 170,
            text: "KinShield đã vận hành thực tế trên Android và Web,",
          },
          {
            start: 171,
            end: 345,
            text: "sẵn sàng nhúng vào Ví MoMo chỉ qua 1 API duy nhất cho hàng chục triệu gia đình Việt.",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
