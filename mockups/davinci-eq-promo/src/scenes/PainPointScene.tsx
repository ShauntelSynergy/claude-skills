import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FadeUp, SlashIn } from "../components/AnimatedText";

interface Review {
  text: string;
  source: string;
  stars: number;
}

interface Props {
  headline: string;
  subtext: string;
  icon: string;
  reviews: Review[];
  accentColor?: string;
}

// Reusable pain point scene — shows competitor complaint with real review quotes
export const PainPointScene: React.FC<Props> = ({
  headline,
  subtext,
  icon,
  reviews,
  accentColor = "#ef4444",
}) => {
  const frame = useCurrentFrame();

  const sceneOpacity = interpolate(frame, [0, 8, 115, 130], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glitch / shake on headline
  const shakeX = frame < 20 ? Math.sin(frame * 3.5) * 4 : 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0a0a0a",
        display: "flex",
        flexDirection: "row",
        opacity: sceneOpacity,
        overflow: "hidden",
      }}
    >
      {/* Left panel — pain description */}
      <div
        style={{
          flex: "0 0 52%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 72px",
          borderRight: `3px solid ${accentColor}22`,
          position: "relative",
        }}
      >
        {/* Red accent bar */}
        <div
          style={{
            width: 5,
            height: 72,
            background: accentColor,
            borderRadius: 3,
            marginBottom: 28,
          }}
        />

        <SlashIn delay={0}>
          <div
            style={{
              fontSize: 80,
              marginBottom: 20,
            }}
          >
            {icon}
          </div>
        </SlashIn>

        <div
          style={{
            transform: `translateX(${shakeX}px)`,
          }}
        >
          <FadeUp delay={6}>
            <div
              style={{
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                fontSize: 58,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.1,
                letterSpacing: -2,
              }}
            >
              {headline}
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={16}>
          <div
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 22,
              color: "#777777",
              marginTop: 20,
              lineHeight: 1.55,
              maxWidth: 460,
            }}
          >
            {subtext}
          </div>
        </FadeUp>
      </div>

      {/* Right panel — real reviews */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 64px",
          gap: 24,
        }}
      >
        <FadeUp delay={0}>
          <div
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              fontSize: 13,
              fontWeight: 700,
              color: accentColor,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            What customers actually say
          </div>
        </FadeUp>

        {reviews.map((review, i) => (
          <FadeUp key={i} delay={10 + i * 14}>
            <div
              style={{
                background: "#151515",
                border: `1px solid #252525`,
                borderLeft: `4px solid ${accentColor}`,
                borderRadius: 10,
                padding: "20px 24px",
              }}
            >
              <div style={{ marginBottom: 8 }}>
                {Array.from({ length: 5 }).map((_, si) => (
                  <span
                    key={si}
                    style={{
                      color: si < review.stars ? "#f59e0b" : "#333",
                      fontSize: 16,
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 17,
                  color: "#cccccc",
                  lineHeight: 1.55,
                  fontStyle: "italic",
                }}
              >
                "{review.text}"
              </div>
              <div
                style={{
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  fontSize: 13,
                  color: "#555",
                  marginTop: 10,
                }}
              >
                — {review.source}
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </div>
  );
};
