import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import { SectionPill, SubtitleBar, TopBrandBar } from "../components/SharedUI";

const LAYERS = [
  {
    num: "LỚP 1",
    title: "X-Ray & ChatGuard",
    desc: "Lọc Zalo/SMS <50ms · Soi Bill giả & VietQR <2s",
    img: "assets/layer-xray.jpg",
    delay: 118,
  },
  {
    num: "LỚP 2",
    title: "Voice AI Can Thiệp",
    desc: "Chấm điểm đe dọa · Tự cất giọng Việt nhắc dừng",
    img: "assets/layer-voice.jpg",
    delay: 146,
  },
  {
    num: "LỚP 3",
    title: "Đồng duyệt 180 giây",
    desc: "Khóa tiền trên Server · Quá 3 phút tự hủy an toàn",
    img: "assets/layer-cosign.jpg",
    delay: 174,
  },
];

export const Scene2Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProg = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const titleProg = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.white,
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <TopBrandBar />

      {/* Soft pink ambient backdrop behind logo */}
      <div
        style={{
          position: "absolute",
          top: -180,
          left: "50%",
          width: 1100,
          height: 700,
          marginLeft: -550,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(216,45,139,0.11) 0%, rgba(255,255,255,0) 68%)",
        }}
      />

      {/* Audio */}
      <Sequence from={6}>
        <Audio src={staticFile("audio/scene2_intro.mp3")} volume={1} />
      </Sequence>
      <Sequence from={8}>
        <Audio src={staticFile("audio/sfx_safe.wav")} volume={0.32} />
      </Sequence>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "60px 100px 128px 100px",
          gap: 24,
        }}
      >
        <SectionPill label="MOMO TECHDAY 2026 · ANTI-SCAM" delay={0} />

        {/* Logo with animated shield rings */}
        <div
          style={{
            position: "relative",
            width: 180,
            height: 180,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 4,
          }}
        >
          {[0, 1].map((ring) => {
            const rp = ((frame + ring * 35) % 70) / 70;
            return (
              <div
                key={ring}
                style={{
                  position: "absolute",
                  width: 170,
                  height: 170,
                  borderRadius: 9999,
                  border: `3px solid ${COLORS.pink}`,
                  scale: `${interpolate(rp, [0, 1], [1, 1.85])}`,
                  opacity: interpolate(rp, [0, 0.2, 1], [0, 0.35, 0]),
                }}
              />
            );
          })}
          <Img
            src={staticFile("assets/logo.png")}
            style={{
              width: 152,
              height: 152,
              borderRadius: 34,
              boxShadow: "0 20px 50px rgba(216,45,139,0.28)",
              scale: `${interpolate(logoProg, [0, 1], [0.55, 1])}`,
              opacity: interpolate(logoProg, [0, 1], [0, 1]),
            }}
          />
        </div>

        {/* Hero Title */}
        <div
          style={{
            textAlign: "center",
            opacity: interpolate(titleProg, [0, 1], [0, 1]),
            translate: `0px ${interpolate(titleProg, [0, 1], [24, 0])}px`,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 84,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Kin<span style={{ color: COLORS.pink }}>Shield</span>
          </h1>
          <p
            style={{
              margin: "10px 0 0 0",
              fontSize: 34,
              fontWeight: 600,
              color: COLORS.slate,
            }}
          >
            Khiên gia đình phòng thủ 3 lớp chống lừa đảo số
          </p>
        </div>

        {/* 3 Defense Layer Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 28,
            width: "100%",
            marginTop: 22,
          }}
        >
          {LAYERS.map((layer, idx) => {
            const p = spring({
              frame: Math.max(0, frame - layer.delay),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            const isHero = idx === 2;
            return (
              <div
                key={layer.num}
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  padding: 26,
                  borderRadius: 26,
                  backgroundColor: isHero ? COLORS.pinkSoft : COLORS.bg,
                  border: `2px solid ${isHero ? COLORS.pink : COLORS.border}`,
                  boxShadow: isHero
                    ? "0 18px 42px rgba(216,45,139,0.14)"
                    : "0 12px 30px rgba(15,23,42,0.05)",
                  opacity: interpolate(p, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(p, [0, 1], [44, 0])}px`,
                }}
              >
                <Img
                  src={staticFile(layer.img)}
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: 22,
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 800,
                      color: COLORS.pinkDark,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {layer.num}
                  </span>
                  <span
                    style={{
                      fontSize: 27,
                      fontWeight: 800,
                      color: COLORS.navy,
                    }}
                  >
                    {layer.title}
                  </span>
                  <span
                    style={{
                      fontSize: 20,
                      color: COLORS.slate,
                      lineHeight: 1.35,
                    }}
                  >
                    {layer.desc}
                  </span>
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
            end: 175,
            text: "Đó là lý do KinShield ra đời — Tấm khiên gia đình phòng thủ 3 lớp,",
          },
          {
            start: 176,
            end: 330,
            text: "bảo vệ cha mẹ từ tin nhắn đầu tiên đến phút chót chuyển tiền.",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
