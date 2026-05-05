import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FadeUp } from "../components/AnimatedText";

// Scene: 0–90 frames (3s) — Dark dramatic opener
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Background pulse
  const glowOpacity = interpolate(frame, [0, 45, 90], [0, 0.18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Exit fade
  const sceneOpacity = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000000",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: sceneOpacity,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial glow pulse */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(200,168,75,1) 0%, transparent 70%)",
          opacity: glowOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Thin gold rule */}
      <FadeUp delay={4}>
        <div
          style={{
            width: 80,
            height: 2,
            background: "#c8a84b",
            marginBottom: 32,
          }}
        />
      </FadeUp>

      <FadeUp delay={0}>
        <div
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: 88,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: -3,
            textAlign: "center",
            lineHeight: 1.05,
          }}
        >
          You've been
          <br />
          <span style={{ color: "#c8a84b" }}>compromising.</span>
        </div>
      </FadeUp>

      <FadeUp delay={14}>
        <div
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: 26,
            color: "#888888",
            marginTop: 28,
            letterSpacing: 1,
            textAlign: "center",
          }}
        >
          On flavor. On control. On consistency.
        </div>
      </FadeUp>
    </div>
  );
};
