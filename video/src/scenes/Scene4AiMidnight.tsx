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

export const Scene4AiMidnight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scanning laser sweeps from frame 6 to 56, then locks into AI result card
  const isResult = frame >= 56;
  const laserTopPct = interpolate(frame, [6, 30, 54], [12, 84, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  const resultProgress = interpolate(frame, [54, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const kcalNum = Math.round(
    interpolate(frame, [56, 80], [0, 485], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );

  return (
    <AbsoluteFill>
      <PastelBackdrop mode="night" />

      <AbsoluteFill
        style={{
          padding: "130px 80px 140px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_UI,
          color: "#FFFFFF",
        }}
      >
        {/* Top Midnight Badge & Title */}
        <div
          style={{
            textAlign: "center",
            opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [0, 0.45 * fps], [-28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 30px",
              borderRadius: 999,
              backgroundColor: "rgba(92, 94, 221, 0.25)",
              border: "2px solid rgba(165, 180, 252, 0.35)",
              fontSize: 28,
              fontWeight: 800,
              color: "#A5B4FC",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            ✨ Midnight Focus • VitaVision AI
          </div>
          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_DISPLAY,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
            }}
          >
            Scan Foto,
            <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg, #A5B4FC 0%, #FE95B6 55%, #FFB295 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Makro Instan.
            </span>
          </div>
        </div>

        {/* Center Dark Frosted AI Scanner Card */}
        <div
          style={{
            width: 880,
            borderRadius: 62,
            padding: 46,
            background:
              "linear-gradient(160deg, rgba(26, 33, 60, 0.92) 0%, rgba(16, 21, 40, 0.88) 100%)",
            border: "2.5px solid rgba(255, 255, 255, 0.14)",
            boxShadow:
              "0 44px 96px -20px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.12)",
            display: "flex",
            flexDirection: "column",
            gap: 34,
          }}
        >
          {/* Viewfinder Box */}
          <div
            style={{
              position: "relative",
              height: 490,
              borderRadius: 44,
              background:
                "linear-gradient(145deg, #5C5EDD 0%, #7C6DF2 52%, #FF5287 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile("assets/clay-lunch.webp")}
              style={{
                width: 320,
                height: 320,
                objectFit: "contain",
                filter: "drop-shadow(0 26px 34px rgba(0,0,0,0.34))",
                scale: `${1 + Math.sin(frame / 10) * 0.03}`,
              }}
            />

            {/* Corner Viewfinder Brackets */}
            {[
              { top: 30, left: 30, borderTop: "7px solid #fff", borderLeft: "7px solid #fff", borderTopLeftRadius: 24 },
              { top: 30, right: 30, borderTop: "7px solid #fff", borderRight: "7px solid #fff", borderTopRightRadius: 24 },
              { bottom: 30, left: 30, borderBottom: "7px solid #fff", borderLeft: "7px solid #fff", borderBottomLeftRadius: 24 },
              { bottom: 30, right: 30, borderBottom: "7px solid #fff", borderRight: "7px solid #fff", borderBottomRightRadius: 24 },
            ].map((corner, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: 58,
                  height: 58,
                  ...corner,
                }}
              />
            ))}

            {/* Animated AI Laser Sweep */}
            {!isResult && (
              <div
                style={{
                  position: "absolute",
                  left: 28,
                  right: 28,
                  top: `${laserTopPct}%`,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 0 32px 10px rgba(255,255,255,0.85)",
                }}
              />
            )}

            {/* Status Pill Inside Viewfinder */}
            <div
              style={{
                position: "absolute",
                bottom: 28,
                padding: "14px 30px",
                borderRadius: 999,
                backgroundColor: isResult
                  ? "rgba(16, 185, 129, 0.92)"
                  : "rgba(15, 20, 38, 0.78)",
                fontSize: 28,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "0.02em",
              }}
            >
              {isResult
                ? "✓ 97% AI Match • Salmon Avocado Bowl"
                : "Menganalisis Porsi & Makro..."}
            </div>
          </div>

          {/* Result Nutrition Breakdown */}
          <div
            style={{
              opacity: isResult ? resultProgress : 0.35,
              translate: `0px ${isResult ? interpolate(resultProgress, [0, 1], [24, 0]) : 16}px`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.58)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  Estimasi Energi
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 76,
                    fontWeight: 800,
                    color: "#A5B4FC",
                    lineHeight: 1.05,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {isResult ? kcalNum : "---"}{" "}
                  <span style={{ fontSize: 34, color: "#FFFFFF" }}>kcal</span>
                </div>
              </div>

              <div
                style={{
                  padding: "14px 28px",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #738AE6, #5C5EDD)",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                + Simpan ke Diary
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 20,
              }}
            >
              {[
                { label: "Carbs", value: "52g", color: "#A5B4FC", bg: "rgba(92,94,221,0.22)" },
                { label: "Protein", value: "36g", color: "#FF82AA", bg: "rgba(255,82,135,0.22)" },
                { label: "Fat", value: "14g", color: "#FCD34D", bg: "rgba(245,158,11,0.22)" },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    borderRadius: 28,
                    padding: "24px 18px",
                    backgroundColor: m.bg,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 48,
                      fontWeight: 800,
                      color: m.color,
                    }}
                  >
                    {isResult ? m.value : "--"}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 24,
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.75)",
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Supporting Copy */}
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: "rgba(255,255,255,0.76)",
            textAlign: "center",
          }}
        >
          100% Client-Side • Cepat &amp; Interaktif
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
