import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FadeUp, SlashIn } from "../components/AnimatedText";

interface Props {
  number: string;
  headline: string;
  body: string;
  vsText: string;  // what competitors do
  eqText: string;  // what EQ does
  icon: string;
}

// Reusable feature scene — "EQ solves this" layout
export const FeatureScene: React.FC<Props> = ({
  number,
  headline,
  body,
  vsText,
  eqText,
  icon,
}) => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 10, 120, 135], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Progress bar animation
  const barWidth = interpolate(frame, [20, 80], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#060606",
        opacity: bgOpacity,
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top gold accent stripe */}
      <div
        style={{
          width: `${barWidth}%`,
          height: 4,
          background: "linear-gradient(90deg, #c8a84b, #f0d080)",
        }}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
        }}
      >
        {/* Left — feature headline */}
        <div
          style={{
            flex: "0 0 48%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 72px",
            borderRight: "1px solid #1a1a1a",
          }}
        >
          <SlashIn delay={0}>
            <div
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: 72,
                marginBottom: 16,
              }}
            >
              {icon}
            </div>
          </SlashIn>

          <FadeUp delay={0}>
            <div
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: "#c8a84b",
                letterSpacing: 4,
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Feature {number}
            </div>
          </FadeUp>

          <FadeUp delay={8}>
            <div
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: 56,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.1,
                letterSpacing: -2,
                marginBottom: 20,
              }}
            >
              {headline}
            </div>
          </FadeUp>

          <FadeUp delay={20}>
            <div
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: 20,
                color: "#666",
                lineHeight: 1.6,
                maxWidth: 420,
              }}
            >
              {body}
            </div>
          </FadeUp>
        </div>

        {/* Right — vs comparison cards */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
            padding: "60px 64px",
          }}
        >
          {/* Others card */}
          <FadeUp delay={12}>
            <div
              style={{
                background: "#0f0f0f",
                border: "1px solid #ef444430",
                borderLeft: "4px solid #ef4444",
                borderRadius: 12,
                padding: "24px 28px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#ef4444",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                ✕ &nbsp;Others
              </div>
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 20,
                  color: "#888",
                  lineHeight: 1.5,
                }}
              >
                {vsText}
              </div>
            </div>
          </FadeUp>

          {/* EQ card */}
          <FadeUp delay={30}>
            <div
              style={{
                background: "#0d0d00",
                border: "1px solid #c8a84b40",
                borderLeft: "4px solid #c8a84b",
                borderRadius: 12,
                padding: "24px 28px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Subtle gold shimmer bg */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(ellipse at 80% 50%, rgba(200,168,75,0.06) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#c8a84b",
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  marginBottom: 10,
                }}
              >
                ✓ &nbsp;DaVinci EQ
              </div>
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 20,
                  color: "#dddddd",
                  lineHeight: 1.5,
                  fontWeight: 600,
                }}
              >
                {eqText}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </div>
  );
};
