import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

// Scene: "There's a better way." — dark-to-gold transition
export const TransitionScene: React.FC = () => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(frame, [10, 40], [0, 340], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textY = interpolate(frame, [30, 50], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subOpacity = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity = interpolate(frame, [70, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#050505",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: bgOpacity * exitOpacity,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Expanding gold line */}
      <div
        style={{
          width: lineWidth,
          height: 3,
          background: "linear-gradient(90deg, #c8a84b, #f0d080)",
          borderRadius: 2,
          marginBottom: 40,
        }}
      />

      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: 96,
            fontWeight: 900,
            color: "#ffffff",
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          There's a{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #c8a84b, #f0d080)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            better
          </span>{" "}
          way.
        </div>
      </div>

      <div
        style={{
          opacity: subOpacity,
          marginTop: 28,
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          fontSize: 24,
          color: "#666",
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        Engineered. Not compromised.
      </div>
    </div>
  );
};
