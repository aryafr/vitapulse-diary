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

const MEAL_CARDS = [
  {
    title: "Sarapan",
    items: ["Roti Gandum", "Telur & Alpukat"],
    kcal: "525",
    image: "assets/clay-breakfast.webp",
    gradient: "linear-gradient(145deg, #FA7D82 0%, #FFB295 100%)",
    shadow: "rgba(250, 125, 130, 0.44)",
    delay: 6,
  },
  {
    title: "Makan Siang",
    items: ["Salmon Panggang", "Sayur & Quinoa"],
    kcal: "602",
    image: "assets/clay-lunch.webp",
    gradient: "linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)",
    shadow: "rgba(92, 94, 221, 0.44)",
    delay: 14,
  },
  {
    title: "Camilan",
    items: ["Rekomendasi:", "300 kcal"],
    kcal: "+",
    image: "assets/clay-snack.webp",
    gradient: "linear-gradient(145deg, #FE95B6 0%, #FF5287 100%)",
    shadow: "rgba(255, 82, 135, 0.44)",
    delay: 22,
  },
  {
    title: "Makan Malam",
    items: ["Gado-Gado Mede", "Tahu & Tempe"],
    kcal: "410",
    image: "assets/clay-dinner.webp",
    gradient: "linear-gradient(145deg, #4AD8B0 0%, #1F9D8B 100%)",
    shadow: "rgba(31, 157, 139, 0.42)",
    delay: 30,
  },
];

export const Scene3ClayCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <PastelBackdrop mode="day" />

      <AbsoluteFill
        style={{
          padding: "130px 80px 140px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_UI,
        }}
      >
        {/* Top Title */}
        <div
          style={{
            textAlign: "center",
            opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [0, 0.45 * fps], [-32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px`,
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: "#FF5287",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Signature 3D Claymorphism
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_DISPLAY,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#1E243B",
            }}
          >
            Sculpted{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, #FA7D82 0%, #5C5EDD 55%, #1F9D8B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Meal Cards.
            </span>
          </div>
        </div>

        {/* 2x2 Staggered Sculpted 3D Clay Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            columnGap: 48,
            rowGap: 88,
            width: 860,
            paddingTop: 54,
          }}
        >
          {MEAL_CARDS.map((card, idx) => {
            const p = interpolate(
              frame,
              [card.delay, card.delay + 20],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              }
            );
            const clayFloat = Math.sin(frame / 12 + idx * 1.4) * 10;
            const staggerY = idx % 2 === 1 ? 36 : 0;

            return (
              <div
                key={card.title}
                style={{
                  position: "relative",
                  height: 430,
                  borderRadius: "34px 128px 34px 34px",
                  background: card.gradient,
                  boxShadow: `0 32px 60px -16px ${card.shadow}`,
                  padding: "136px 38px 38px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  color: "#FFFFFF",
                  opacity: p,
                  scale: `${interpolate(p, [0, 1], [0.84, 1])}`,
                  translate: `0px ${interpolate(p, [0, 1], [70, 0]) + staggerY}px`,
                }}
              >
                {/* Glossy Dome Highlight */}
                <div
                  style={{
                    position: "absolute",
                    top: -28,
                    left: 24,
                    width: 152,
                    height: 152,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.2)",
                  }}
                />

                {/* 3D Clay Food Illustration Breaking Out Top-Left */}
                <Img
                  src={staticFile(card.image)}
                  style={{
                    position: "absolute",
                    top: -78,
                    left: 26,
                    width: 176,
                    height: 176,
                    objectFit: "contain",
                    filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.26))",
                    translate: `0px ${clayFloat}px`,
                  }}
                />

                <div>
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 44,
                      fontWeight: 800,
                      lineHeight: 1.1,
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontSize: 28,
                      fontWeight: 600,
                      lineHeight: 1.35,
                      color: "rgba(255,255,255,0.9)",
                    }}
                  >
                    {card.items.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>

                {card.kcal === "+" ? (
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 999,
                      backgroundColor: "#FFFFFF",
                      color: "#FF5287",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_DISPLAY,
                      fontSize: 56,
                      fontWeight: 800,
                      boxShadow: "0 14px 28px rgba(0,0,0,0.16)",
                    }}
                  >
                    +
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 66,
                        fontWeight: 800,
                        lineHeight: 1,
                      }}
                    >
                      {card.kcal}
                    </span>
                    <span
                      style={{
                        fontSize: 28,
                        fontWeight: 700,
                        opacity: 0.88,
                      }}
                    >
                      kcal
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Caption */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "#4C556E",
            textAlign: "center",
          }}
        >
          16 Menu Nusantara &amp; 4 Program Diet Aktif
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
