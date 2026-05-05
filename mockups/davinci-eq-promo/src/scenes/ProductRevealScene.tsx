import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FadeUp, ScaleIn } from "../components/AnimatedText";

// Scene: DaVinci EQ product reveal
export const ProductRevealScene: React.FC = () => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gold shimmer sweep
  const shimmerX = interpolate(frame, [20, 80], [-600, 2600], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Rotate the product mockup slightly
  const rotate = interpolate(frame, [0, 180], [-4, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitOpacity = interpolate(frame, [160, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "radial-gradient(ellipse at 50% 60%, #1a1400 0%, #000000 70%)",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        opacity: bgOpacity * exitOpacity,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Shimmer sweep overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: shimmerX,
          width: 200,
          height: "100%",
          background:
            "linear-gradient(90deg, transparent, rgba(200,168,75,0.06), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Left — product visual placeholder */}
      <div
        style={{
          flex: "0 0 50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 40px",
        }}
      >
        <ScaleIn delay={8}>
          <div
            style={{
              width: 340,
              height: 560,
              transform: `rotate(${rotate}deg)`,
              position: "relative",
            }}
          >
            {/* EQ device illustration — stylized SVG placeholder */}
            <svg
              width="340"
              height="560"
              viewBox="0 0 340 560"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer glow */}
              <ellipse cx="170" cy="480" rx="100" ry="18" fill="#c8a84b" opacity="0.18" />

              {/* Base / body */}
              <rect x="90" y="200" width="160" height="280" rx="30" fill="#111111" stroke="#c8a84b" strokeWidth="1.5" />

              {/* Quartz crucible window */}
              <rect x="115" y="230" width="110" height="110" rx="16" fill="#0d0d0d" stroke="#c8a84b33" strokeWidth="1" />
              <ellipse cx="170" cy="285" rx="38" ry="38" fill="#1a1200" stroke="#c8a84b" strokeWidth="1.5" />
              <ellipse cx="170" cy="285" rx="24" ry="24" fill="#c8a84b" opacity="0.15" />
              {/* Inner quartz glow */}
              <ellipse cx="170" cy="285" rx="14" ry="14" fill="#f0d080" opacity="0.35" />

              {/* Touchscreen */}
              <rect x="120" y="360" width="100" height="60" rx="10" fill="#0a0a0a" stroke="#c8a84b44" strokeWidth="1" />
              <rect x="130" y="368" width="80" height="44" rx="6" fill="#111800" />
              {/* Screen content lines */}
              <rect x="140" y="376" width="50" height="4" rx="2" fill="#c8a84b" opacity="0.6" />
              <rect x="140" y="386" width="36" height="3" rx="2" fill="#666" opacity="0.5" />
              <rect x="140" y="396" width="44" height="3" rx="2" fill="#666" opacity="0.4" />

              {/* Side button */}
              <rect x="84" y="300" width="8" height="30" rx="4" fill="#222" stroke="#c8a84b44" strokeWidth="1" />

              {/* Water bubbler top section */}
              <rect x="110" y="110" width="120" height="100" rx="20" fill="#0d0d0d" stroke="#c8a84b55" strokeWidth="1" />
              {/* Water line */}
              <ellipse cx="170" cy="175" rx="42" ry="10" fill="#001a33" opacity="0.8" />
              {/* Bubble dots */}
              <circle cx="155" cy="155" r="4" fill="#0077cc" opacity="0.4" />
              <circle cx="175" cy="148" r="3" fill="#0077cc" opacity="0.3" />
              <circle cx="185" cy="158" r="2.5" fill="#0077cc" opacity="0.35" />

              {/* Mouthpiece */}
              <rect x="148" y="40" width="44" height="80" rx="22" fill="#141414" stroke="#c8a84b55" strokeWidth="1" />
              <ellipse cx="170" cy="42" rx="18" ry="7" fill="#1a1a1a" stroke="#c8a84b" strokeWidth="1" />

              {/* DaVinci wordmark */}
              <text x="170" y="448" textAnchor="middle" fill="#c8a84b" fontSize="11" fontFamily="Helvetica, Arial" fontWeight="700" letterSpacing="3">DaVinci</text>

              {/* Gold ring accent */}
              <circle cx="170" cy="285" r="46" stroke="#c8a84b" strokeWidth="0.75" opacity="0.3" strokeDasharray="6 4" />
            </svg>

            {/* Glow ring beneath device */}
            <div
              style={{
                position: "absolute",
                bottom: -20,
                left: "50%",
                transform: "translateX(-50%)",
                width: 200,
                height: 40,
                background:
                  "radial-gradient(ellipse, rgba(200,168,75,0.35) 0%, transparent 70%)",
                filter: "blur(12px)",
              }}
            />
          </div>
        </ScaleIn>
      </div>

      {/* Right — copy */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 72px 60px 40px",
        }}
      >
        <FadeUp delay={4}>
          <div
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 13,
              fontWeight: 700,
              color: "#c8a84b",
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            Introducing
          </div>
        </FadeUp>

        <FadeUp delay={10}>
          <div
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 100,
              fontWeight: 900,
              letterSpacing: -5,
              lineHeight: 0.9,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #c8a84b 0%, #f0d080 60%, #c8a84b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              EQ
            </span>
          </div>
        </FadeUp>

        <FadeUp delay={18}>
          <div
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 28,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: -0.5,
              marginBottom: 20,
            }}
          >
            Electric Quartz Rig
          </div>
        </FadeUp>

        <FadeUp delay={26}>
          <div
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 20,
              color: "#888888",
              lineHeight: 1.65,
              maxWidth: 440,
              marginBottom: 36,
            }}
          >
            DaVinci's first concentrate device. Pure quartz from heat
            to mouthpiece. No compromises on flavor, control, or
            consistency — ever.
          </div>
        </FadeUp>

        <FadeUp delay={36}>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {[
              { value: "$549", label: "MSRP" },
              { value: "50×", label: "Sessions / charge" },
              { value: "450–650°F", label: "Temp range" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    fontSize: 32,
                    fontWeight: 900,
                    color: "#c8a84b",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    fontSize: 12,
                    color: "#555",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </div>
  );
};
