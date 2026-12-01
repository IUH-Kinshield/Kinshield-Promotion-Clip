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
import { PhoneFrame, SectionPill, SubtitleBar, TopBrandBar } from "../components/SharedUI";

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
        {/* LEFT COLUMN: Story + Detection Types + Privacy Guarantee */}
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

          {/* Detection Types */}
          <div
            style={{
              backgroundColor: COLORS.white,
              border: `1.5px solid ${COLORS.border}`,
              borderRadius: 26,
              padding: "22px 26px",
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              boxShadow: "0 14px 36px rgba(15,23,42,0.05)",
            }}
          >
            {["Zalo / SMS", "Hóa đơn", "VietQR"].map((item) => (
              <span
                key={item}
                style={{
                  padding: "10px 16px",
                  borderRadius: 999,
                  backgroundColor: COLORS.pinkSoft,
                  color: COLORS.pinkDark,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {item}
              </span>
            ))}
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
              <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.pinkPill }}>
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
