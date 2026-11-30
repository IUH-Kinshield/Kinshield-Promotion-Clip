import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_FAMILY } from "../theme";

export const TopBrandBar: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 10,
        backgroundColor: COLORS.pink,
        zIndex: 50,
        boxShadow: dark ? "0 0 24px rgba(216,45,139,0.55)" : "none",
      }}
    />
  );
};

export const SectionPill: React.FC<{
  label: string;
  variant?: "pink" | "dark" | "red";
  delay?: number;
}> = ({ label, variant = "pink", delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 180 },
  });

  const bg =
    variant === "red"
      ? COLORS.redSoft
      : variant === "dark"
        ? "rgba(216,45,139,0.2)"
        : COLORS.pinkPill;
  const color =
    variant === "red"
      ? COLORS.red
      : variant === "dark"
        ? "#F9A8D4"
        : COLORS.pinkDark;
  const border =
    variant === "red"
      ? COLORS.redBorder
      : variant === "dark"
        ? "rgba(216,45,139,0.45)"
        : COLORS.borderPink;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 24px",
        borderRadius: 999,
        backgroundColor: bg,
        border: `1.5px solid ${border}`,
        color,
        fontFamily: FONT_FAMILY,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        opacity: interpolate(prog, [0, 1], [0, 1]),
        translate: `0px ${interpolate(prog, [0, 1], [18, 0])}px`,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          backgroundColor: variant === "red" ? COLORS.red : COLORS.pink,
        }}
      />
      {label}
    </div>
  );
};

export const PhoneFrame: React.FC<{
  title?: string;
  badge?: string;
  badgeColor?: string;
  width?: number;
  height?: number;
  children: React.ReactNode;
}> = ({
  title,
  badge,
  badgeColor = COLORS.pink,
  width = 430,
  height = 760,
  children,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 46,
        backgroundColor: COLORS.navy,
        padding: 14,
        boxShadow: "0 30px 70px rgba(15, 23, 42, 0.22)",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Inner screen */}
      <div
        style={{
          flex: 1,
          borderRadius: 34,
          backgroundColor: COLORS.white,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        {/* Status bar */}
        <div
          style={{
            height: 46,
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: COLORS.bg,
            borderBottom: `1px solid ${COLORS.border}`,
            fontFamily: FONT_FAMILY,
            fontSize: 16,
            fontWeight: 700,
            color: COLORS.navy,
          }}
        >
          <span>09:41</span>
          <div
            style={{
              width: 84,
              height: 22,
              borderRadius: 999,
              backgroundColor: COLORS.navy,
            }}
          />
          <span style={{ color: COLORS.muted }}>5G · 100%</span>
        </div>

        {/* Optional Phone Role Header */}
        {title && (
          <div
            style={{
              padding: "14px 22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${COLORS.border}`,
              backgroundColor: COLORS.white,
            }}
          >
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: 20,
                fontWeight: 800,
                color: COLORS.navy,
              }}
            >
              {title}
            </span>
            {badge && (
              <span
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 14,
                  fontWeight: 700,
                  color: COLORS.white,
                  backgroundColor: badgeColor,
                  padding: "5px 12px",
                  borderRadius: 999,
                }}
              >
                {badge}
              </span>
            )}
          </div>
        )}

        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export const SubtitleBar: React.FC<{
  lines: Array<{ start: number; end: number; text: string }>;
  dark?: boolean;
}> = ({ lines, dark = false }) => {
  const frame = useCurrentFrame();
  const active = lines.find((l) => frame >= l.start && frame <= l.end);
  if (!active) return null;

  const fadeIn = interpolate(frame, [active.start, active.start + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [active.end - 8, active.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 34,
        left: 120,
        right: 120,
        display: "flex",
        justifyContent: "center",
        zIndex: 40,
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      <div
        style={{
          backgroundColor: dark
            ? "rgba(15, 23, 42, 0.86)"
            : "rgba(15, 23, 42, 0.9)",
          border: `1.5px solid ${dark ? "rgba(216,45,139,0.5)" : "rgba(255,255,255,0.12)"}`,
          color: COLORS.white,
          fontFamily: FONT_FAMILY,
          fontSize: 28,
          fontWeight: 600,
          lineHeight: 1.38,
          padding: "14px 34px",
          borderRadius: 18,
          textAlign: "center",
          boxShadow: "0 14px 36px rgba(15, 23, 42, 0.25)",
          maxWidth: 1460,
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
