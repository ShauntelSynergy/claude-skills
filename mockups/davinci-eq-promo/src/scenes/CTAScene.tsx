import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FadeUp, ScaleIn } from "../components/AnimatedText";

// Final CTA scene
export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Expanding ring animation
  const ring1 = interpolate(frame, [10, 80], [0.4, 2.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring1Opacity = interpolate(frame, [10, 80], [0.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring2 = interpolate(frame, [30, 100], [0.4, 2.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring2Opacity = interpolate(frame, [30, 100], [0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Button pulse
  const btnScale = interpolate(
    frame,
    [60, 75, 90, 105, 120],
    [1, 1.03, 1, 1.03, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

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
        opacity: bgOpacity,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Pulsing ring 1 */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: "1px solid rgba(200,168,75,0.4)",
          transform: `scale(${ring1})`,
          opacity: ring1Opacity,
          pointerEvents: "none",
        }}
      />
      {/* Pulsing ring 2 */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: "1px solid rgba(200,168,75,0.3)",
          transform: `scale(${ring2})`,
          opacity: ring2Opacity,
          pointerEvents: "none",
        }}
      />

      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 400,
          background:
            "radial-gradient(ellipse, rgba(200,168,75,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <ScaleIn delay={0}>
        <div
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: 13,
            fontWeight: 700,
            color: "#c8a84b",
            letterSpacing: 5,
            textTransform: "uppercase",
            textAlign: "center",
            marginBottom: 24,
          }}
        >
          DaVinci Vaporizers
        </div>
      </ScaleIn>

      <FadeUp delay={6}>
        <div
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: 108,
            fontWeight: 900,
            letterSpacing: -5,
            lineHeight: 0.9,
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(135deg, #c8a84b 0%, #f0d080 50%, #c8a84b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Meet the EQ.
          </span>
        </div>
      </FadeUp>

      <FadeUp delay={20}>
        <div
          style={{
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            fontSize: 26,
            color: "#888",
            marginBottom: 52,
            textAlign: "center",
            letterSpacing: 0.5,
          }}
        >
          Pure quartz. Precision control. Zero compromise.
        </div>
      </FadeUp>

      <FadeUp delay={32}>
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          {/* Primary CTA */}
          <div
            style={{
              transform: `scale(${btnScale})`,
              background: "linear-gradient(135deg, #c8a84b, #f0d080)",
              borderRadius: 8,
              padding: "18px 48px",
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 18,
              fontWeight: 800,
              color: "#000000",
              letterSpacing: 0.5,
              textAlign: "center",
            }}
          >
            Shop the EQ →
          </div>

          {/* Secondary CTA */}
          <div
            style={{
              border: "1px solid #333",
              borderRadius: 8,
              padding: "18px 40px",
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 18,
              fontWeight: 700,
              color: "#666",
              textAlign: "center",
            }}
          >
            davincivaporizer.com
          </div>
        </div>
      </FadeUp>

      <FadeUp delay={50}>
        <div
          style={{
            marginTop: 56,
            display: "flex",
            gap: 48,
          }}
        >
          {[
            { icon: "💎", label: "Full Quartz Pathway" },
            { icon: "📱", label: "No App Required" },
            { icon: "🛡️", label: "10-Year Warranty" },
            { icon: "🌊", label: "Jacuzzi Bubbler" },
          ].map((item) => (
            <div key={item.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{item.icon}</div>
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 13,
                  color: "#555",
                  letterSpacing: 1,
                }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </FadeUp>
    </div>
  );
};
