import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PastelBackdrop } from "../components/PastelBackdrop";
import { FONT_DISPLAY, FONT_UI } from "../fonts";

const TECH_TAGS = [
  "React 19",
  "TypeScript",
  "Tailwind v4",
  "Framer Motion",
  "3D Clay UI",
];

export const Scene5OutroCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroP = interpolate(frame, [0, 0.6 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const authorP = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill>
      <PastelBackdrop mode="day" />

      <AbsoluteFill
        style={{
          padding: "140px 80px 140px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_UI,
        }}
      >
        {/* Top 4 Mini 3D Clay Icons Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            opacity: heroP,
            translate: `0px ${interpolate(heroP, [0, 1], [-24, 0])}px`,
          }}
        >
          {[
            "assets/clay-breakfast.webp",
            "assets/clay-lunch.webp",
            "assets/clay-snack.webp",
            "assets/clay-dinner.webp",
          ].map((src, idx) => (
            <Img
              key={src}
              src={staticFile(src)}
              style={{
                width: 112,
                height: 112,
                objectFit: "contain",
                filter: "drop-shadow(0 12px 16px rgba(54,62,128,0.22))",
                translate: `0px ${Math.sin(frame / 11 + idx * 1.3) * 10}px`,
              }}
            />
          ))}
        </div>

        {/* Center Brand & Live Demo CTA */}
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: heroP,
            scale: `${interpolate(heroP, [0, 1], [0.88, 1])}`,
          }}
        >
          <div
            style={{
              width: 146,
              height: 146,
              borderRadius: 40,
              background: "linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)",
              boxShadow: "0 26px 50px -12px rgba(92, 94, 221, 0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_DISPLAY,
              fontSize: 78,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            V.
          </div>

          <div
            style={{
              marginTop: 32,
              fontFamily: FONT_DISPLAY,
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "#1E243B",
            }}
          >
            VitaPulse<span style={{ color: "#FF5287" }}>.</span>
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 44,
              fontWeight: 700,
              color: "#525B76",
            }}
          >
            Coba Live Interactive Demo
          </div>

          {/* URL Pill */}
          <div
            style={{
              marginTop: 36,
              padding: "24px 46px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #738AE6 0%, #5C5EDD 100%)",
              boxShadow: "0 24px 48px -12px rgba(92, 94, 221, 0.52)",
              fontFamily: FONT_DISPLAY,
              fontSize: 38,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "-0.01em",
            }}
          >
            aryafr.github.io/vitapulse-diary
          </div>

          {/* Tech Stack Pills */}
          <div
            style={{
              marginTop: 38,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 16,
              maxWidth: 860,
            }}
          >
            {TECH_TAGS.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "12px 26px",
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.88)",
                  border: "2px solid rgba(255,255,255,0.95)",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#434C68",
                  boxShadow: "0 10px 24px -10px rgba(72, 82, 168, 0.16)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Author Signature Card */}
        <div
          style={{
            width: 880,
            borderRadius: "36px 96px 36px 36px",
            padding: "46px 52px",
            background: "linear-gradient(145deg, #212848 0%, #141933 100%)",
            boxShadow: "0 34px 72px -16px rgba(20, 25, 51, 0.45)",
            color: "#FFFFFF",
            opacity: authorP,
            translate: `0px ${interpolate(authorP, [0, 1], [54, 0])}px`,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "#A5B4FC",
              textTransform: "uppercase",
            }}
          >
            Designed, Built &amp; Deployed By
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_DISPLAY,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            Arya Fathul Ramadhan
          </div>
          <div
            style={{
              marginTop: 10,
              fontSize: 32,
              fontWeight: 600,
              color: "rgba(255,255,255,0.74)",
            }}
          >
            Full-Stack &amp; UI/UX Engineer • Open for Projects
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
