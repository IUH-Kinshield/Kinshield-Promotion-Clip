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

export const Scene5Layer3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline inside Scene 5 (475 frames):
  // 0-75: Bác Nam taps Transfer 20.000.000 đ -> Server locks 180s
  // 75-150: Signal pulse travels from Parent phone -> Child phone
  // 150-260: Child phone shows CHẶN NGAY / DUYỆT while 180s counts down
  // 265: Child taps CHẶN NGAY -> both phones flip to SAVED / BLOCKED!
  const held = frame >= 50;
  const childReceived = frame >= 135;
  const blocked = frame >= 270;

  const secRemaining = blocked
    ? 172
    : Math.max(172, 180 - Math.floor(Math.max(0, frame - 50) / 28));

  // Signal dot progress across center bridge (frames 75 -> 145)
  const pulseX = interpolate(frame, [75, 145], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Tap ripple on CHẶN NGAY button at frame 258-275
  const tapScale = interpolate(frame, [256, 266, 274], [1, 0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const savedProg = spring({
    frame: Math.max(0, frame - 270),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const childCardProg = spring({
    frame: Math.max(0, frame - 135),
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  // Circular countdown progress
  const circleRadius = 64;
  const circumference = 2 * Math.PI * circleRadius;
  const ringOffset = circumference * (1 - secRemaining / 180);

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
        <Audio src={staticFile("audio/scene5_layer3.mp3")} volume={1} />
      </Sequence>
      <Sequence from={50}>
        <Audio src={staticFile("audio/sfx_alert.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={270}>
        <Audio src={staticFile("audio/sfx_safe.wav")} volume={0.5} />
      </Sequence>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100%",
          padding: "46px 86px 116px 86px",
          gap: 18,
        }}
      >
        <SectionPill label="LỚP 3 · ĐỒNG DUYỆT GIA ĐÌNH 180 GIÂY (FAIL-SAFE)" delay={0} />

        <h2
          style={{
            margin: 0,
            fontSize: 52,
            fontWeight: 800,
            color: COLORS.navy,
            textAlign: "center",
            letterSpacing: "-0.02em",
          }}
        >
          Khóa cứng <span style={{ color: COLORS.pink }}>20.000.000 đ</span> trên Server — Con chặn chỉ 1 chạm
        </h2>

        {/* DUAL PHONES + CENTER SIGNAL BRIDGE */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            gap: 36,
            marginTop: 6,
          }}
        >
          {/* LEFT PHONE: MÁY BÁC NAM */}
          <PhoneFrame
            title="Máy Bác Nam (65t)"
            badge={blocked ? "AN TOÀN" : held ? "GIỮ LỆNH 180s" : "CHUYỂN TIỀN"}
            badgeColor={blocked ? COLORS.navy : COLORS.pink}
            width={450}
            height={690}
          >
            <div
              style={{
                padding: 22,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: blocked ? COLORS.pinkSoft : COLORS.white,
              }}
            >
              {/* Transfer summary */}
              <div
                style={{
                  backgroundColor: COLORS.bg,
                  border: `1.5px solid ${COLORS.border}`,
                  borderRadius: 20,
                  padding: 18,
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.muted }}>
                  LỆNH CHUYỂN KHOẢN
                </div>
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 800,
                    color: COLORS.navy,
                    marginTop: 4,
                  }}
                >
                  20.000.000 đ
                </div>
                <div style={{ fontSize: 17, color: COLORS.slate, marginTop: 4 }}>
                  Đến: TK lạ · NGUYEN VAN X (Cảnh báo 92đ)
                </div>
              </div>

              {/* Center Status: Either 180s Countdown OR Blocked Safe */}
              {!blocked ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div style={{ position: "relative", width: 156, height: 156 }}>
                    <svg width="156" height="156" viewBox="0 0 156 156">
                      <circle
                        cx="78"
                        cy="78"
                        r={circleRadius}
                        fill="none"
                        stroke={COLORS.pinkPill}
                        strokeWidth="12"
                      />
                      <circle
                        cx="78"
                        cy="78"
                        r={circleRadius}
                        fill="none"
                        stroke={COLORS.pink}
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={ringOffset}
                        transform="rotate(-90 78 78)"
                      />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 42,
                          fontWeight: 800,
                          color: COLORS.pinkDark,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {secRemaining}s
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.muted }}>
                        ĐANG GIỮ
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: COLORS.navy,
                      textAlign: "center",
                    }}
                  >
                    Tiền CHƯA bị trừ!
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      color: COLORS.slate,
                      textAlign: "center",
                    }}
                  >
                    Đang chờ con gái Lan xác nhận trong 3 phút...
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    backgroundColor: COLORS.white,
                    border: `2.5px solid ${COLORS.pink}`,
                    borderRadius: 24,
                    padding: 24,
                    textAlign: "center",
                    opacity: interpolate(savedProg, [0, 1], [0, 1]),
                    scale: `${interpolate(savedProg, [0, 1], [0.88, 1])}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: COLORS.pinkDark,
                      letterSpacing: "0.05em",
                    }}
                  >
                    ĐÃ HỦY LỆNH AN TOÀN
                  </div>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 800,
                      color: COLORS.navy,
                      marginTop: 8,
                    }}
                  >
                    Cứu trọn 20.000.000 đ!
                  </div>
                  <div style={{ fontSize: 18, color: COLORS.slate, marginTop: 8 }}>
                    Số dư tài khoản của bác vẫn còn nguyên vẹn 100%.
                  </div>
                </div>
              )}

              {/* Bottom Fail-safe note inside parent phone */}
              <div
                style={{
                  backgroundColor: COLORS.navy,
                  color: COLORS.white,
                  borderRadius: 16,
                  padding: "12px 16px",
                  fontSize: 16,
                  fontWeight: 600,
                  textAlign: "center",
                }}
              >
                Mặc định Fail-Safe: Quá 180s → Tự hủy an toàn
              </div>
            </div>
          </PhoneFrame>

          {/* CENTER SERVER BRIDGE */}
          <div
            style={{
              width: 340,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                backgroundColor: blocked ? COLORS.navy : COLORS.pinkSoft,
                border: `2px solid ${blocked ? COLORS.navy : COLORS.pink}`,
                borderRadius: 24,
                padding: "20px 24px",
                textAlign: "center",
                width: "100%",
                boxShadow: "0 14px 32px rgba(15,23,42,0.08)",
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: blocked ? COLORS.pinkPill : COLORS.pinkDark,
                  letterSpacing: "0.06em",
                }}
              >
                KINSHIELD SERVER
              </div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: blocked ? COLORS.white : COLORS.navy,
                  marginTop: 6,
                }}
              >
                {blocked ? "Lệnh đã hủy ✓" : "Khóa Redis 180s"}
              </div>
              <div
                style={{
                  fontSize: 17,
                  color: blocked ? "#CBD5E1" : COLORS.slate,
                  marginTop: 4,
                }}
              >
                {blocked
                  ? "Ngăn trừ tiền 100% ở phía máy chủ"
                  : "Gửi cảnh báo realtime sang máy Con"}
              </div>
            </div>

            {/* Animated Signal Track */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: 10,
                borderRadius: 999,
                backgroundColor: COLORS.border,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${pulseX}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: COLORS.pink,
                }}
              />
            </div>

            {/* Fail-Safe Rule Pill */}
            <div
              style={{
                backgroundColor: COLORS.white,
                border: `1.5px solid ${COLORS.border}`,
                borderRadius: 18,
                padding: "14px 18px",
                textAlign: "center",
                fontSize: 17,
                fontWeight: 600,
                color: COLORS.slate,
                lineHeight: 1.4,
              }}
            >
              <strong style={{ color: COLORS.navy }}>2/3 nhánh giữ tiền:</strong>
              <br />
              Con bấm Chặn HOẶC Quá 180s con bận đều tự hủy!
            </div>
          </div>

          {/* RIGHT PHONE: MÁY CON GÁI LAN */}
          <PhoneFrame
            title="Máy Lan (Con gái)"
            badge={blocked ? "ĐÃ CHẶN" : childReceived ? "DUYỆT GẤP" : "Sẵn sàng"}
            badgeColor={blocked ? COLORS.navy : COLORS.red}
            width={450}
            height={690}
          >
            <div
              style={{
                padding: 22,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundColor: COLORS.bg,
              }}
            >
              {!childReceived ? (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    color: COLORS.muted,
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  Đang kết nối bảo vệ
                  <br />
                  Gia đình Bác Nam...
                </div>
              ) : !blocked ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    opacity: interpolate(childCardProg, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(childCardProg, [0, 1], [28, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: COLORS.redSoft,
                      border: `2px solid ${COLORS.red}`,
                      borderRadius: 22,
                      padding: 20,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        color: COLORS.red,
                        letterSpacing: "0.05em",
                      }}
                    >
                      YÊU CẦU ĐỒNG DUYỆT KHẨN
                    </div>
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: COLORS.navy,
                        marginTop: 8,
                      }}
                    >
                      Bố Nam đang chuyển 20.000.000 đ
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        color: COLORS.slate,
                        marginTop: 8,
                        lineHeight: 1.4,
                      }}
                    >
                      Phát hiện cuộc gọi nghi giả Công an (92đ) cách đây 1 phút!
                    </div>
                  </div>

                  {/* 2 Action Buttons */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div
                      style={{
                        backgroundColor: COLORS.red,
                        color: COLORS.white,
                        borderRadius: 20,
                        padding: "22px 24px",
                        textAlign: "center",
                        fontSize: 24,
                        fontWeight: 800,
                        boxShadow: "0 14px 32px rgba(190,18,60,0.34)",
                        scale: `${tapScale}`,
                      }}
                    >
                      CHẶN NGAY (HỦY LỆNH)
                    </div>
                    <div
                      style={{
                        backgroundColor: COLORS.white,
                        color: COLORS.slate,
                        border: `1.5px solid ${COLORS.border}`,
                        borderRadius: 20,
                        padding: "18px 24px",
                        textAlign: "center",
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      Xác nhận đúng — Duyệt chuyển
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                    textAlign: "center",
                    opacity: interpolate(savedProg, [0, 1], [0, 1]),
                    scale: `${interpolate(savedProg, [0, 1], [0.9, 1])}`,
                  }}
                >
                  <div
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: 999,
                      backgroundColor: COLORS.pink,
                      color: COLORS.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 54,
                      fontWeight: 800,
                      boxShadow: "0 16px 36px rgba(216,45,139,0.3)",
                    }}
                  >
                    ✓
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.navy }}>
                    Lan đã bấm CHẶN!
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      color: COLORS.slate,
                      lineHeight: 1.45,
                      padding: "0 12px",
                    }}
                  >
                    Giao dịch 20.000.000 đ đã bị hủy vĩnh viễn trên Server.
                  </div>
                </div>
              )}
            </div>
          </PhoneFrame>
        </div>
      </div>

      <SubtitleBar
        lines={[
          {
            start: 8,
            end: 235,
            text: "Chốt chặn cuối cùng — Lớp 3: Đồng duyệt Gia đình 180 giây. Tiền được giữ cứng trên Server để con chặn chỉ 1 chạm.",
          },
          {
            start: 236,
            end: 465,
            text: "Nếu quá 3 phút con bận hay mất mạng, hệ thống mặc định tự động hủy an toàn (Fail-Safe).",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
