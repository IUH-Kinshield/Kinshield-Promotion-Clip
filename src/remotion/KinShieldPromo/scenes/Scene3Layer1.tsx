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
import { PhoneFrame, SectionPill, SubtitleBar, TopBrandBar } from "../components/SharedUI";

const BENCHMARKS = [
  { label: "Giải mã VietQR (Offline)", time: "0.03s", pct: 12, delay: 90 },
  { label: "Lọc Zalo / SMS (Tầng 1 cục bộ)", time: "0.05s", pct: 18, delay: 115 },
  { label: "Soi Link giả & Tên miền", time: "0.65s", pct: 48, delay: 140 },
  { label: "Pháp y Bill ELA + Claude AI", time: "1.80s", pct: 92, delay: 165 },
];

export const Scene3Layer1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProg = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  // Scanning beam runs from frame 130 to 230
  const scanActive = frame >= 120 && frame <= 238;
  const scanY = interpolate(frame, [120, 178, 238], [0, 260, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Red Alert pops in at frame 242
  const alertProg = spring({
    frame: Math.max(0, frame - 242),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        fontFamily: FONT_FAMILY,
        overflow: "hidden",
      }}
    >
      <TopBrandBar />

      <Sequence from={6}>
        <Audio src={staticFile("audio/scene3_layer1.mp3")} volume={1} />
      </Sequence>
      <Sequence from={242}>
        <Audio src={staticFile("audio/sfx_alert.wav")} volume={0.42} />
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
        {/* LEFT COLUMN: Story + Speed Bars + Privacy Guarantee */}
        <div
          style={{
            flex: 1.15,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div>
            <SectionPill label="LỚP 1 · X-RAY & CHATGUARD" delay={0} />
          </div>

          <h2
            style={{
              margin: 0,
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.14,
              color: COLORS.navy,
              letterSpacing: "-0.02em",
              opacity: interpolate(titleProg, [0, 1], [0, 1]),
              translate: `0px ${interpolate(titleProg, [0, 1], [26, 0])}px`,
            }}
          >
            Lọc riêng tư tại máy <span style={{ color: COLORS.pink }}>&lt;50ms</span>
            <br />
            Soi ảnh Bill giả <span style={{ color: COLORS.pink }}>&lt;2 giây</span>
          </h2>

          {/* Speed Benchmark Card */}
          <div
            style={{
              backgroundColor: COLORS.white,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 26,
              padding: "28px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              boxShadow: "0 14px 36px rgba(15,23,42,0.05)",
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: COLORS.muted,
                letterSpacing: "0.06em",
              }}
            >
              TỐC ĐỘ PHẢN HỒI THỰC TẾ
            </div>
            {BENCHMARKS.map((b, idx) => {
              const w = interpolate(frame, [b.delay, b.delay + 34], [0, b.pct], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.cubic),
              });
              return (
                <div key={b.label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 22,
                      fontWeight: 700,
                      color: COLORS.navy,
                    }}
                  >
                    <span>{b.label}</span>
                    <span style={{ color: idx === 3 ? COLORS.pinkDark : COLORS.pink }}>
                      {b.time}
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 16,
                      borderRadius: 999,
                      backgroundColor: COLORS.surface,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${w}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: idx === 3 ? COLORS.pinkDark : COLORS.pink,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Privacy Badge */}
          <div
            style={{
              backgroundColor: COLORS.navy,
              color: COLORS.white,
              borderRadius: 22,
              padding: "22px 30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.pinkPill }}>
                90%+ tin nhắn dừng ngay ở Tầng 1 trên điện thoại
              </div>
              <div style={{ fontSize: 20, color: "#CBD5E1", marginTop: 4 }}>
                Hội thoại gia đình bình thường không bao giờ gửi lên máy chủ.
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live Phone X-Ray Scanner Mockup */}
        <div style={{ flex: 0.85, display: "flex", justifyContent: "center" }}>
          <PhoneFrame title="KinShield X-Ray" badge="Lớp 1 Bật" width={470} height={820}>
            <div
              style={{
                padding: 22,
                display: "flex",
                flexDirection: "column",
                gap: 18,
                height: "100%",
                backgroundColor: COLORS.bg,
              }}
            >
              {/* Incoming Zalo Notification */}
              <div
                style={{
                  backgroundColor: COLORS.white,
                  border: `1.5px solid ${COLORS.border}`,
                  borderRadius: 20,
                  padding: 16,
                  boxShadow: "0 8px 20px rgba(15,23,42,0.05)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 16,
                    fontWeight: 700,
                    color: COLORS.muted,
                    marginBottom: 6,
                  }}
                >
                  <span>ZALO · Người lạ gửi ảnh Bill</span>
                  <span>Vừa xong</span>
                </div>
                <div style={{ fontSize: 19, fontWeight: 600, color: COLORS.navy }}>
                  “Chú ơi cháu chuyển nhầm 20tr, chú bấm link hoàn lại giúp cháu nhé!”
                </div>
              </div>

              {/* Forged Bill Image with Animated Scan Laser */}
              <div
                style={{
                  position: "relative",
                  borderRadius: 22,
                  overflow: "hidden",
                  border: `2px solid ${frame >= 242 ? COLORS.red : COLORS.pink}`,
                  height: 290,
                  backgroundColor: COLORS.white,
                }}
              >
                <Img
                  src={staticFile("assets/scenario-bill.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                {/* Scanning laser line */}
                {scanActive && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: scanY,
                        height: 6,
                        backgroundColor: COLORS.pink,
                        boxShadow: "0 0 24px 6px rgba(216,45,139,0.75)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 14,
                        right: 14,
                        backgroundColor: COLORS.navy,
                        color: COLORS.white,
                        padding: "8px 16px",
                        borderRadius: 999,
                        fontSize: 16,
                        fontWeight: 700,
                      }}
                    >
                      Đang soi pháp y ELA...
                    </div>
                  </>
                )}

                {/* ELA Detection Tag */}
                {frame >= 242 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      left: 14,
                      backgroundColor: COLORS.red,
                      color: COLORS.white,
                      padding: "8px 16px",
                      borderRadius: 999,
                      fontSize: 16,
                      fontWeight: 800,
                    }}
                  >
                    PHÁT HIỆN CHỈNH SỬA (ELA 94%)
                  </div>
                )}
              </div>

              {/* Red Alert Result Card */}
              <div
                style={{
                  backgroundColor: COLORS.redSoft,
                  border: `2px solid ${COLORS.red}`,
                  borderRadius: 22,
                  padding: "20px 22px",
                  opacity: interpolate(alertProg, [0, 1], [0, 1]),
                  scale: `${interpolate(alertProg, [0, 1], [0.92, 1])}`,
                }}
              >
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: COLORS.red,
                    marginBottom: 8,
                  }}
                >
                  CẢNH BÁO ĐỎ — NGHI LỪA ĐẢO
                </div>
                <div
                  style={{
                    fontSize: 19,
                    fontWeight: 600,
                    color: COLORS.navy,
                    lineHeight: 1.4,
                  }}
                >
                  Ảnh hóa đơn có dấu hiệu ghép số tiền & đường link giả mạo. Tuyệt đối không bấm hoặc chuyển tiền!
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
            end: 235,
            text: "Lớp 1: X-Ray & ChatGuard — Lọc tin nhắn Zalo, SMS ngay trên máy trong 50ms,",
          },
          {
            start: 236,
            end: 465,
            text: "soi ảnh hóa đơn giả và mã VietQR dưới 2 giây mà vẫn giữ trọn riêng tư gia đình.",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
