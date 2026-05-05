import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { HookScene } from "./scenes/HookScene";
import { PainPointScene } from "./scenes/PainPointScene";
import { TransitionScene } from "./scenes/TransitionScene";
import { ProductRevealScene } from "./scenes/ProductRevealScene";
import { FeatureScene } from "./scenes/FeatureScene";
import { CTAScene } from "./scenes/CTAScene";

/*
  VIDEO TIMELINE  (30 fps)
  ─────────────────────────────────────────────────────────────────
  00:00 –  3:00  (  0 –  90f)  Hook — "You've been compromising."
  03:00 –  7:30  ( 90 – 225f)  Pain #1 — Atomizer keeps breaking
  07:30 – 12:00  (225 – 360f)  Pain #2 — App dependency hell
  12:00 – 16:30  (360 – 495f)  Pain #3 — Flavor ruined by metal/ceramic
  16:30 – 19:30  (495 – 585f)  Transition — "There's a better way."
  19:30 – 25:30  (585 – 765f)  Product Reveal — DaVinci EQ
  25:30 – 30:00  (765 – 900f)  Feature 1 — Pure Quartz
  30:00 – 34:30  (900 –1035f)  Feature 2 — No App, Just Touch
  34:30 – 39:00  (1035–1170f)  Feature 3 — Jacuzzi Bubbler
  39:00 – 43:30  (1170–1305f)  Feature 4 — Smart Path Precision
  43:30 – 50:00  (1305–1500f)  CTA — "Meet the EQ."
  ─────────────────────────────────────────────────────────────────
  Total: ~50 seconds
*/

export const PromoVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>

      {/* ── Scene 1: Hook ── */}
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill>
          <HookScene />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 2: Pain Point — Atomizer Failures ── */}
      <Sequence from={90} durationInFrames={135}>
        <AbsoluteFill>
          <PainPointScene
            headline={"Your atomizer\nbroke. Again."}
            subtext="Competitor e-rigs force you to replace expensive atomizers every 4–6 weeks. $80 a pop. No warning. No recourse."
            icon="💔"
            accentColor="#ef4444"
            reviews={[
              {
                text: "Needed to buy three chambers in five months. The device costs more to maintain than my rent.",
                source: "Verified Buyer — PissedConsumer",
                stars: 1,
              },
              {
                text: "Red/white connection error on day 3. Support told me it was 'user error.' They ghosted me after.",
                source: "Trustpilot Review",
                stars: 1,
              },
              {
                text: "The atomizer pooled and splattered all over the bubbler with any real-sized dab. Unusable.",
                source: "Reddit r/waxpen",
                stars: 2,
              },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 3: Pain Point — App Dependency ── */}
      <Sequence from={225} durationInFrames={135}>
        <AbsoluteFill>
          <PainPointScene
            headline={"Held hostage\nby an app."}
            subtext="Pair your phone. Update firmware. Lose Bluetooth connection mid-session. Some devices won't even heat without the app installed."
            icon="📵"
            accentColor="#f97316"
            reviews={[
              {
                text: "Bluetooth drops constantly. Had to re-pair it every single session. Ridiculous for a $400 device.",
                source: "Amazon Review, 1★",
                stars: 1,
              },
              {
                text: "The app required a firmware update to even function. Took 30 minutes out of the box.",
                source: "Reddit r/vaporents",
                stars: 2,
              },
              {
                text: "What if my phone dies? What if the app is discontinued? I paid for hardware, not a subscription.",
                source: "Reddit r/waxpen",
                stars: 2,
              },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 4: Pain Point — Flavor Compromise ── */}
      <Sequence from={360} durationInFrames={135}>
        <AbsoluteFill>
          <PainPointScene
            headline={"Metal taste.\nMuted terpenes."}
            subtext="Titanium and ceramic pathways absorb flavor compounds. You're paying premium prices for a muted, compromised experience."
            icon="😤"
            accentColor="#a855f7"
            reviews={[
              {
                text: "After 3 months there's a permanent metallic aftertaste no matter how much I clean it.",
                source: "Leafly Community Review",
                stars: 2,
              },
              {
                text: "The ceramic bowl kills the terpenes. My live resin tastes like nothing. Switched back to torch.",
                source: "Verified Purchase, Amazon",
                stars: 1,
              },
              {
                text: "You can tell immediately when there's metal in the airpath. The flavor profile is completely flattened.",
                source: "Reddit r/CannabisExtracts",
                stars: 2,
              },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 5: Transition ── */}
      <Sequence from={495} durationInFrames={90}>
        <AbsoluteFill>
          <TransitionScene />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 6: Product Reveal ── */}
      <Sequence from={585} durationInFrames={180}>
        <AbsoluteFill>
          <ProductRevealScene />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 7: Feature 1 — Pure Quartz ── */}
      <Sequence from={765} durationInFrames={135}>
        <AbsoluteFill>
          <FeatureScene
            number="01"
            headline={"Full Quartz.\nPure Flavor."}
            body="Every surface the vapor touches — crucible, atomizer, pathway — is quartz. No metal. No ceramic. Just the taste your concentrates were meant to deliver."
            icon="💎"
            vsText="Metal and ceramic heating surfaces absorb terpenes and introduce off-flavors that get worse with every use."
            eqText="Full quartz crucible and atomizer from heat to mouthpiece. Zero flavor contamination. Every single session."
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 8: Feature 2 — No App ── */}
      <Sequence from={900} durationInFrames={135}>
        <AbsoluteFill>
          <FeatureScene
            number="02"
            headline={"No app.\nJust touch."}
            body="A full-color touchscreen sits on the device. Set precision temperature, choose Smart Path mode, customize your session — all without unlocking your phone."
            icon="👆"
            vsText="Competitors require a phone app for basic temperature control. Bluetooth drops. Firmware updates interrupt sessions."
            eqText="Integrated touchscreen with Precision and Smart Path modes. Every control is on the device — always."
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 9: Feature 3 — Jacuzzi Bubbler ── */}
      <Sequence from={1035} durationInFrames={135}>
        <AbsoluteFill>
          <FeatureScene
            number="03"
            headline={"Built-in\nJacuzzi\nbubbler."}
            body="60ml water filtration engineered specifically for the EQ's airflow. Cool, smooth vapor with zero splashback — not a generic attachment bolted on after the fact."
            icon="🌊"
            vsText="Generic glass attachments create airflow mismatches, splashback, and drag. They fall off in transit."
            eqText="Proprietary Jacuzzi filtration system built into the device. Matched airflow, zero splashback, 60ml capacity."
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 10: Feature 4 — Precision ── */}
      <Sequence from={1170} durationInFrames={135}>
        <AbsoluteFill>
          <FeatureScene
            number="04"
            headline={"Repeatable.\nEvery time."}
            body="Precision mode locks temperature to the exact degree. Smart Path mode gradually evolves heat across the session — like a sommelier for your concentrates."
            icon="🎯"
            vsText="Cheap e-rigs swing ±20°F from target temp. Inconsistent sessions mean wasted product and unpredictable effects."
            eqText="450–650°F with ±1°F accuracy. Precision mode holds it. Smart Path evolves it. 50 sessions per charge."
          />
        </AbsoluteFill>
      </Sequence>

      {/* ── Scene 11: CTA ── */}
      <Sequence from={1305} durationInFrames={195}>
        <AbsoluteFill>
          <CTAScene />
        </AbsoluteFill>
      </Sequence>

    </AbsoluteFill>
  );
};
