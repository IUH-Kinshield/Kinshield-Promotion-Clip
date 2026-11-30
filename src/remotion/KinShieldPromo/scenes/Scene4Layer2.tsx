import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";
import { PhoneFrame, SectionPill, SubtitleBar, TopBrandBar } from "../components/SharedUI";

const CALL_STEPS = [
  {
    step: "1. Giả danh uy tín",
    quote: "“Tôi là Công an quận, bác dính đường dây rửa tiền...”",
    score: "35đ",
    at: 48,
  },
  {
    step: "2. Hù dọa & Cô lập",
    quote: "“Tuyệt đối giữ bí mật, không được kể với con cái!”",
    score: "62đ",
    at: 130,
  },
  {
    step: "3. Ép chuyển tiền ngay",
    quote: "“Chuyển ngay 20 triệu để chứng minh trong sạch!”",
    score: "92đ",
    at: 215,
    critical: true,
  },
];

export const Scene4Layer2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Climbing risk score: 0 -> 35 -> 62 -> 92
  const riskScore = Math.round(
    interpolate(frame, [20, 90, 175, 255], [12, 35, 62, 92], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }),
  );
  const triggered = frame >= 245;
  const speaking = frame >= 332 && frame <= 525;

  const triggerProg = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const sosProg = spring({
    frame: Math.max(0, frame - 355),
    fps,
    config: { damping: 16, stiffness: 160 },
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

      {/* Narrator first (6 -> 323), alert ping at 245, then REAL In-App Voice AI speaks (332 -> 520)! */}
      <Sequence from={6}>
        <Audio src={staticFile("audio/scene4_layer2.mp3")} volume={1} />
      </Sequence>
      <Sequence from={245}>
        <Audio src={staticFile("audio/sfx_alert.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={332}>
        <Audio src={staticFile("audio/scene4_alert.mp3")} volume={1} />
      </Sequence>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          height: "100%",
          padding: "68px 100px 124px 100px",
          gap: 72,
        }}
      >
        {/* LEFT COLUMN: Escalation Steps + Live Risk Score Bar */}
        <div style={{ flex: 1.15, display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <SectionPill label="LỚP 2 · VOICE AI CAN THIỆP GIỌNG NÓI" delay={0} />
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.15,
              color: COLORS.navy,
              letterSpacing: "-0.02em",
            }}
          >
            Vượt mốc <span style={{ color: COLORS.pink }}>75 điểm</span> — Voice AI
            <br />
            tự cất giọng Việt nhắc dừng
          </h2>

          {/* Risk Meter Card */}
          <div
            style={{
              backgroundColor: triggered ? COLORS.pinkSoft : COLORS.bg,
              border: `2px solid ${triggered ? COLORS.pink : COLORS.border}`,
              borderRadius: 24,
              padding: "22px 28px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy }}>
                ĐIỂM RỦI RO THAO TÚNG REALTIME
              </span>
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 800,
                  color: triggered ? COLORS.red : COLORS.navy,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {riskScore} / 100
              </span>
            </div>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 22,
                borderRadius: 999,
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.border}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${riskScore}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: triggered ? COLORS.red : COLORS.pink,
                }}
              />
              {/* 75-point trigger line */}
              <div
                style={{
                  position: "absolute",
                  left: "75%",
                  top: 0,
                  bottom: 0,
                  width: 3,
                  backgroundColor: COLORS.navy,
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 8,
                fontSize: 17,
                fontWeight: 600,
                color: COLORS.muted,
              }}
            >
              <span>An toàn (0)</span>
              <span style={{ color: COLORS.pinkDark, fontWeight: 800 }}>
                Ngưỡng can thiệp (75đ)
              </span>
              <span>Nguy kịch (100)</span>
            </div>
          </div>

          {/* 3 Escalation Cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {CALL_STEPS.map((cs) => {
              const p = spring({
                frame: Math.max(0, frame - cs.at),
                fps,
                config: { damping: 18, stiffness: 160 },
              });
              const active = frame >= cs.at;
              return (
                <div
                  key={cs.step}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 18,
                    padding: "18px 24px",
                    borderRadius: 20,
                    backgroundColor: cs.critical && active ? COLORS.redSoft : COLORS.bg,
                    border: `1.5px solid ${cs.critical && active ? COLORS.red : COLORS.border}`,
                    opacity: interpolate(p, [0, 1], [0.22, 1]),
                    translate: `${interpolate(p, [0, 1], [-24, 0])}px 0px`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: cs.critical ? COLORS.red : COLORS.navy,
                      }}
                    >
                      {cs.step}
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontStyle: "italic",
                        color: COLORS.slate,
                        marginTop: 4,
                      }}
                    >
                      {cs.quote}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: cs.critical ? COLORS.red : COLORS.pinkDark,
                      flexShrink: 0,
                    }}
                  >
                    {cs.score}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Live Call Monitor Phone Mockup */}
        <div style={{ flex: 0.85, display: "flex", justifyContent: "center" }}>
          <PhoneFrame
            title="Giám sát Cuộc gọi"
            badge={triggered ? "CẢNH BÁO 92đ" : "Đang nghe"}
            badgeColor={triggered ? COLORS.red : COLORS.pink}
            width={470}
            height={820}
          >
            <div
              style={{
                padding: 24,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                backgroundColor: triggered ? COLORS.redSoft : COLORS.bg,
              }}
            >
              {/* Caller Header */}
              <div style={{ textAlign: "center", marginTop: 12 }}>
                <div
                  style={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: triggered ? COLORS.red : COLORS.muted,
                    letterSpacing: "0.06em",
                  }}
                >
                  {triggered ? "PHÁT HIỆN KỊCH BẢN LỪA ĐẢO" : "CUỘC GỌI ĐẾN · SỐ LẠ"}
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.navy,
                    marginTop: 6,
                  }}
                >
                  +84 24 8888 9999
                </div>
                <div style={{ fontSize: 19, color: COLORS.slate, marginTop: 4 }}>
                  01:{String(Math.min(59, Math.floor(frame / 10) + 12)).padStart(2, "0")} · Loa ngoài bật
                </div>
              </div>

              {/* Animated 20-bar Audio Waveform */}
              <div
                style={{
                  height: 140,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "0 16px",
                }}
              >
                {Array.from({ length: 20 }).map((_, idx) => {
                  const amp = speaking
                    ? 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.35 + idx * 0.65))
                    : 0.25 + 0.5 * Math.abs(Math.sin(frame * 0.2 + idx * 0.5));
                  const barH = Math.round(24 + amp * 96);
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 11,
                        height: barH,
                        borderRadius: 999,
                        backgroundColor: speaking
                          ? COLORS.pink
                          : triggered
                            ? COLORS.red
                            : COLORS.navy,
                      }}
                    />
                  );
                })}
              </div>

              {/* Voice AI Speaking Card */}
              <div
                style={{
                  backgroundColor: COLORS.pink,
                  color: COLORS.white,
                  borderRadius: 24,
                  padding: "22px 24px",
                  boxShadow: "0 18px 40px rgba(216,45,139,0.32)",
                  opacity: interpolate(triggerProg, [0, 1], [0, 1]),
                  scale: `${interpolate(triggerProg, [0, 1], [0.9, 1])}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: COLORS.pinkPill,
                    marginBottom: 8,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>LOA KINSHIELD</span>
                  <span>{speaking ? "● ĐANG ĐỌC" : "SẴN SÀNG"}</span>
                </div>
                <div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.38 }}>
                  “Cô chú dừng lại ngay! Đây là dấu hiệu lừa đảo, tuyệt đối không chuyển tiền!”
                </div>
              </div>

              {/* Simultaneous SOS + Layer 3 Flag */}
              <div
                style={{
                  backgroundColor: COLORS.navy,
                  color: COLORS.white,
                  borderRadius: 20,
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  opacity: interpolate(sosProg, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(sosProg, [0, 1], [20, 0])}px`,
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 800, color: COLORS.pinkPill }}>
                  ĐỒNG THỜI KÍCH HOẠT:
                </div>
                <div style={{ fontSize: 18, color: "#E2E8F0" }}>
                  • Bắn báo động SOS sang máy Con gái Lan
                </div>
                <div style={{ fontSize: 18, color: "#E2E8F0" }}>
                  • Bật cờ khóa chuyển tiền 180s (Lớp 3)
                </div>
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>

      <SubtitleBar
        lines={[
          {
            start: 8,
            end: 325,
            text: "Lớp 2: Voice AI — Khi cuộc gọi hù dọa vượt mốc 75 điểm, loa máy cha mẹ lập tức cất giọng nhắc dừng lại.",
          },
          {
            start: 332,
            end: 530,
            text: "🔊 KinShield Voice AI: “Cô chú dừng lại ngay! Đây là dấu hiệu lừa đảo, tuyệt đối không chuyển tiền!”",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
