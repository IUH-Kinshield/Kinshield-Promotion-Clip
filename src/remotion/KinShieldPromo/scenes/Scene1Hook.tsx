import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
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

const SCAMS = [
  {
    img: "assets/scenario-police.jpg",
    tag: "GIẢ CÔNG AN · VNEID",
    title: "“Dính án rửa tiền — chuyển tiền xác minh ngay!”",
    delay: 68,
  },
  {
    img: "assets/scenario-bill.jpg",
    tag: "BILL CHUYỂN KHOẢN GIẢ",
    title: "“Gửi nhầm 20 triệu — bấm link hoàn lại gấp!”",
    delay: 112,
  },
  {
    img: "assets/scenario-deepvoice.jpg",
    tag: "DEEPVOICE NGƯỜI THÂN",
    title: "“Bố ơi con gặp nạn — chuyển tiền cấp cứu!”",
    delay: 156,
  },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animated 18.900 counter
  const statVal = Math.round(
    interpolate(frame, [24, 110], [0, 18900], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }),
  );
  const formattedStat = statVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  const titleProg = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const pulse = 0.55 + 0.45 * Math.sin(frame / 10);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.navy,
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <TopBrandBar dark />

      {/* Subtle crimson atmospheric glow */}
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -180,
          width: 960,
          height: 960,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(190,18,60,0.28) 0%, rgba(15,23,42,0) 70%)",
          opacity: pulse,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: -180,
          width: 820,
          height: 820,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(216,45,139,0.22) 0%, rgba(15,23,42,0) 70%)",
        }}
      />

      {/* Voiceover + Alert SFX */}
      <Sequence from={8}>
        <Audio src={staticFile("audio/scene1_hook.mp3")} volume={1} />
      </Sequence>
      <Sequence from={68}>
        <Audio src={staticFile("audio/sfx_alert.wav")} volume={0.35} />
      </Sequence>

      {/* Main Content Split */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "88px 100px 130px 100px",
          height: "100%",
          gap: 72,
        }}
      >
        {/* LEFT: Big Headline + Stats */}
        <div
          style={{
            flex: 1.15,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div>
            <SectionPill label="THỰC TRẠNG LỪA ĐẢO TẠI VIỆT NAM" variant="dark" delay={0} />
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.12,
              color: COLORS.white,
              letterSpacing: "-0.02em",
              opacity: interpolate(titleProg, [0, 1], [0, 1]),
              translate: `0px ${interpolate(titleProg, [0, 1], [32, 0])}px`,
            }}
          >
            Chỉ <span style={{ color: COLORS.pink }}>3 phút</span> thao túng
            <br />
            mất sạch tiền tiết kiệm
          </h1>

          {/* Hero Stat Card */}
          <div
            style={{
              marginTop: 8,
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1.5px solid rgba(190,18,60,0.55)",
              borderRadius: 28,
              padding: "30px 36px",
              display: "flex",
              alignItems: "baseline",
              gap: 24,
            }}
          >
            <div
              style={{
                fontSize: 82,
                fontWeight: 800,
                color: "#FB7185",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formattedStat}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: COLORS.white }}>
                tỷ đồng / năm
              </span>
              <span style={{ fontSize: 22, color: "#94A3B8" }}>
                Thiệt hại lừa đảo trực tuyến (NCA 2024)
              </span>
            </div>
          </div>

          {/* 2 Secondary Mini Stats */}
          <div style={{ display: "flex", gap: 24 }}>
            {[
              { num: "1 / 220", desc: "Người dùng VN từng bị lừa" },
              { num: "< 3 phút", desc: "Từ cuộc gọi đe dọa đến mất tiền" },
            ].map((item, idx) => {
              const p = spring({
                frame: Math.max(0, frame - (48 + idx * 18)),
                fps,
                config: { damping: 18, stiffness: 150 },
              });
              return (
                <div
                  key={item.num}
                  style={{
                    flex: 1,
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(148,163,184,0.22)",
                    borderRadius: 22,
                    padding: "22px 26px",
                    opacity: interpolate(p, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(p, [0, 1], [24, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 40,
                      fontWeight: 800,
                      color: COLORS.white,
                      marginBottom: 4,
                    }}
                  >
                    {item.num}
                  </div>
                  <div style={{ fontSize: 21, color: "#CBD5E1" }}>{item.desc}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: 3 Incoming Scam Alerts */}
        <div
          style={{
            flex: 0.9,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {SCAMS.map((scam) => {
            const p = spring({
              frame: Math.max(0, frame - scam.delay),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            return (
              <div
                key={scam.tag}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  backgroundColor: "rgba(30, 41, 59, 0.92)",
                  border: "1.5px solid rgba(251, 113, 133, 0.45)",
                  borderRadius: 26,
                  padding: 20,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
                  opacity: interpolate(p, [0, 1], [0, 1]),
                  translate: `${interpolate(p, [0, 1], [80, 0])}px 0px`,
                }}
              >
                <Img
                  src={staticFile(scam.img)}
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 18,
                    objectFit: "cover",
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: "#FB7185",
                    }}
                  >
                    {scam.tag}
                  </span>
                  <span
                    style={{
                      fontSize: 25,
                      fontWeight: 600,
                      color: COLORS.white,
                      lineHeight: 1.32,
                    }}
                  >
                    {scam.title}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SubtitleBar
        dark
        lines={[
          {
            start: 10,
            end: 195,
            text: "Tại Việt Nam, kẻ gian chỉ cần chưa đầy 3 phút để thao túng tâm lý người lớn tuổi,",
          },
          {
            start: 196,
            end: 340,
            text: "gây thiệt hại hơn 18.900 tỷ đồng mỗi năm.",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
