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

const ORBIT_CLAY = [
  {
    src: "assets/clay-breakfast.webp",
    label: "Sarapan",
    x: -310,
    y: -250,
    grad: "linear-gradient(145deg, #FA7D82 0%, #FFB295 100%)",
    delay: 6,
  },
  {
    src: "assets/clay-lunch.webp",
    label: "Makan Siang",
    x: 310,
    y: -220,
    grad: "linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)",
    delay: 11,
  },
  {
    src: "assets/clay-snack.webp",
    label: "Camilan",
    x: -290,
    y: 255,
    grad: "linear-gradient(145deg, #FE95B6 0%, #FF5287 100%)",
    delay: 16,
  },
  {
    src: "assets/clay-dinner.webp",
    label: "Makan Malam",
    x: 300,
    y: 235,
    grad: "linear-gradient(145deg, #4AD8B0 0%, #1F9D8B 100%)",
    delay: 21,
  },
];

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const floatPhase = Math.sin(frame / 14) * 12;

  return (
    <AbsoluteFill>
      <PastelBackdrop mode="day" />

      <AbsoluteFill
        style={{
          padding: "130px 84px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_UI,
        }}
      >
        {/* Top Tag Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "18px 34px",
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.86)",
            border: "2px solid rgba(255,255,255,0.95)",
            boxShadow: "0 18px 40px -12px rgba(92, 94, 221, 0.22)",
            opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [0, 0.5 * fps], [-32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px`,
          }}
        >
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: 999,
              background: "linear-gradient(135deg, #FA7D82, #FF5287)",
            }}
          />
          <span
            style={{
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: "#5C5EDD",
              textTransform: "uppercase",
            }}
          >
            3D Clay Nutrition Diary
          </span>
        </div>

        {/* Center Hero Stage with Floating 3D Clay Icons */}
        <div
          style={{
            position: "relative",
            width: 900,
            height: 760,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Orbiting 3D Clay Cards */}
          {ORBIT_CLAY.map((item, idx) => {
            const p = interpolate(frame, [item.delay, item.delay + 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            });
            const bob = Math.sin(frame / 13 + idx * 1.6) * 14;
            return (
              <div
                key={item.label}
                style={{
                  position: "absolute",
                  width: 184,
                  height: 184,
                  borderRadius: "28px 68px 28px 28px",
                  background: item.grad,
                  boxShadow: "0 26px 48px -14px rgba(54, 62, 128, 0.34)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: p,
                  scale: `${interpolate(p, [0, 1], [0.5, 1])}`,
                  translate: `${item.x * p}px ${item.y * p + bob}px`,
                }}
              >
                <Img
                  src={staticFile(item.src)}
                  style={{
                    width: 148,
                    height: 148,
                    objectFit: "contain",
                    filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.22))",
                  }}
                />
              </div>
            );
          })}

          {/* Center Frosted Glass Brand Tile */}
          <div
            style={{
              width: 390,
              height: 390,
              borderRadius: "54px 118px 54px 54px",
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(244,246,251,0.82) 100%)",
              border: "3px solid rgba(255,255,255,0.96)",
              boxShadow:
                "0 36px 80px -18px rgba(72, 82, 168, 0.28), inset 0 2px 0 rgba(255,255,255,1)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              scale: `${interpolate(frame, [2, 22], [0.65, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              })}`,
              translate: `0px ${floatPhase}px`,
            }}
          >
            <div
              style={{
                width: 152,
                height: 152,
                borderRadius: 42,
                background: "linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)",
                boxShadow: "0 24px 44px -10px rgba(92, 94, 221, 0.52)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_DISPLAY,
                fontSize: 82,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              V.
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: FONT_DISPLAY,
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#1E243B",
              }}
            >
              VitaPulse<span style={{ color: "#FF5287" }}>.</span>
            </div>
          </div>
        </div>

        {/* Bottom Kinetic Hook Headline */}
        <div
          style={{
            textAlign: "center",
            opacity: interpolate(frame, [16, 34], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [16, 36], [44, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#1E243B",
            }}
          >
            Catat Kalori
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              background:
                "linear-gradient(90deg, #5C5EDD 0%, #FA7D82 55%, #FF5287 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Satu Ketukan.
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 42,
              fontWeight: 600,
              color: "#5E6782",
            }}
          >
            Kalori • Makro • Hidrasi • AI Scan
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
