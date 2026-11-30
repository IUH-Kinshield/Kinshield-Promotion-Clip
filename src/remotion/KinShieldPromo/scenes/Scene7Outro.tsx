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
import { SubtitleBar, TopBrandBar } from "../components/SharedUI";

export const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProg = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const textProg = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const pillProg = spring({
    frame: Math.max(0, frame - 64),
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
      {/* Bottom subtle pink accent strip */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 12,
          backgroundColor: COLORS.pinkSoft,
        }}
      />

      {/* Soft centered magenta halo */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 980,
          height: 980,
          marginLeft: -490,
          marginTop: -490,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(216,45,139,0.12) 0%, rgba(255,255,255,0) 68%)",
        }}
      />

      <Sequence from={6}>
        <Audio src={staticFile("audio/scene7_outro.mp3")} volume={1} />
      </Sequence>
      <Sequence from={18}>
        <Audio src={staticFile("audio/sfx_safe.wav")} volume={0.35} />
      </Sequence>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          padding: "80px 120px 128px 120px",
          gap: 24,
          textAlign: "center",
        }}
      >
        <Img
          src={staticFile("assets/logo.png")}
          style={{
            width: 190,
            height: 190,
            borderRadius: 42,
            boxShadow: "0 24px 60px rgba(216,45,139,0.28)",
            scale: `${interpolate(logoProg, [0, 1], [0.6, 1])}`,
            opacity: interpolate(logoProg, [0, 1], [0, 1]),
          }}
        />

        <div
          style={{
            opacity: interpolate(textProg, [0, 1], [0, 1]),
            translate: `0px ${interpolate(textProg, [0, 1], [28, 0])}px`,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 96,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Kin<span style={{ color: COLORS.pink }}>Shield</span>
          </h1>
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.pink,
              marginTop: 12,
            }}
          >
            Khiên gia đình chống lừa đảo số
          </div>
          <div
            style={{
              fontSize: 30,
              fontStyle: "italic",
              color: COLORS.slate,
              marginTop: 14,
            }}
          >
            “Giữ bình tĩnh cho cha mẹ, giữ an tâm cho con cái.”
          </div>
        </div>

        {/* Metadata Pills */}
        <div
          style={{
            display: "flex",
            gap: 22,
            marginTop: 18,
            opacity: interpolate(pillProg, [0, 1], [0, 1]),
            translate: `0px ${interpolate(pillProg, [0, 1], [22, 0])}px`,
          }}
        >
          <div
            style={{
              padding: "16px 34px",
              borderRadius: 999,
              backgroundColor: COLORS.pinkPill,
              border: `1.5px solid ${COLORS.borderPink}`,
              color: COLORS.pinkDark,
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            IUH 18ATT · TD26-AQSHVD
          </div>
          <div
            style={{
              padding: "16px 34px",
              borderRadius: 999,
              backgroundColor: COLORS.navy,
              color: COLORS.white,
              fontSize: 24,
              fontWeight: 800,
            }}
          >
            https://www.kinshield.click
          </div>
        </div>

        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: COLORS.muted,
            marginTop: 10,
            opacity: interpolate(pillProg, [0, 1], [0, 1]),
          }}
        >
          MoMo TechDay 2026 · Chủ đề Anti-Scam
        </div>
      </div>

      <SubtitleBar
        lines={[
          {
            start: 8,
            end: 180,
            text: "KinShield — Giữ bình tĩnh cho cha mẹ, giữ an tâm cho con cái.",
          },
          {
            start: 181,
            end: 345,
            text: "Hẹn gặp bạn tại MoMo TechDay 2026!",
          },
        ]}
      />
    </AbsoluteFill>
  );
};
