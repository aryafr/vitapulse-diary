import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PastelBackdrop } from "../components/PastelBackdrop";
import { FONT_DISPLAY, FONT_UI } from "../fonts";

export const Scene2CalorieGlass: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = interpolate(frame, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Ring count-up animation
  const ringRatio = interpolate(frame, [10, 56], [0.06, 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const kcalLeft = Math.round(
    interpolate(frame, [10, 56], [2630, 1503], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );
  const eatenKcal = Math.round(
    interpolate(frame, [12, 52], [0, 1127], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );
  const burnedKcal = Math.round(
    interpolate(frame, [16, 52], [0, 102], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    })
  );

  // SVG Ring geometry
  const ringSize = 310;
  const stroke = 26;
  const radius = (ringSize - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ringRatio);
  const angleRad = (ringRatio * 360 - 90) * (Math.PI / 180);
  const cx = ringSize / 2;
  const cy = ringSize / 2;
  const tipX = cx + radius * Math.cos(angleRad);
  const tipY = cy + radius * Math.sin(angleRad);

  // Floating pill bounce
  const waterPulse = interpolate(frame, [42, 52, 64], [1, 1.09, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waterMl = frame >= 46 ? 2000 : 1750;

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
        {/* Top Kinetic Title */}
        <div
          style={{
            textAlign: "center",
            opacity: interpolate(frame, [0, 0.45 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [0, 0.5 * fps], [-30, 0], {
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
              color: "#5C5EDD",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Frameless Glass UI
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
            Cincin Kalori
            <br />
            <span style={{ color: "#5C5EDD" }}>Real-Time.</span>
          </div>
        </div>

        {/* Center Frameless Frosted Glass App Canvas with Break-Out Floating Pills */}
        <div
          style={{
            position: "relative",
            width: 880,
            borderRadius: 68,
            padding: "74px 52px 58px",
            background:
              "linear-gradient(160deg, rgba(255,255,255,0.88) 0%, rgba(245,247,252,0.78) 100%)",
            border: "3px solid rgba(255,255,255,0.95)",
            boxShadow:
              "0 44px 96px -22px rgba(72, 82, 168, 0.24), inset 0 2px 0 rgba(255,255,255,1)",
            opacity: cardProgress,
            scale: `${interpolate(cardProgress, [0, 1], [0.9, 1])}`,
            translate: `0px ${interpolate(cardProgress, [0, 1], [60, 0])}px`,
          }}
        >
          {/* Break-Out Floating Pill Top-Left: Streak & Burn */}
          <div
            style={{
              position: "absolute",
              top: -34,
              left: 44,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "16px 28px",
              borderRadius: 999,
              backgroundColor: "#FFFFFF",
              border: "2px solid rgba(255,255,255,0.98)",
              boxShadow: "0 18px 36px -10px rgba(255, 82, 135, 0.3)",
              translate: `0px ${Math.sin(frame / 14) * 6}px`,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 999,
                background: "linear-gradient(135deg, #FE95B6, #FF5287)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              🔥
            </div>
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 30,
                fontWeight: 800,
                color: "#FF5287",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              -{burnedKcal} kcal
            </span>
            <span style={{ color: "#CBD2E4", fontSize: 26 }}>•</span>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#4B536E",
              }}
            >
              9d Streak
            </span>
          </div>

          {/* Break-Out Floating Button Top-Right: +250ml Hydration */}
          <div
            style={{
              position: "absolute",
              top: -40,
              right: -24,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "18px 30px",
              borderRadius: 34,
              background: "linear-gradient(135deg, #60A5FA 0%, #5C5EDD 100%)",
              border: "3px solid rgba(255,255,255,0.5)",
              boxShadow: "0 24px 44px -10px rgba(92, 94, 221, 0.52)",
              color: "#FFFFFF",
              scale: `${waterPulse}`,
            }}
          >
            <span style={{ fontSize: 32 }}>💧</span>
            <div>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 30,
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                +250ml
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 22,
                  fontWeight: 700,
                  opacity: 0.9,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {waterMl} ml
              </div>
            </div>
          </div>

          {/* Header Row inside Glass Card */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 34,
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 48,
                fontWeight: 800,
                color: "#1E243B",
              }}
            >
              My Diary
            </div>
            <div
              style={{
                padding: "12px 26px",
                borderRadius: 999,
                backgroundColor: "rgba(92, 94, 221, 0.1)",
                fontSize: 28,
                fontWeight: 700,
                color: "#5C5EDD",
              }}
            >
              Mediterranean Diet
            </div>
          </div>

          {/* Sculpted White Summary Card */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "28px 104px 28px 28px",
              padding: "46px 44px",
              boxShadow: "0 24px 52px -14px rgba(92, 94, 221, 0.14)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {/* Left Eaten / Burned Stack */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 44,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                  <div
                    style={{
                      width: 10,
                      height: 86,
                      borderRadius: 999,
                      background: "linear-gradient(180deg, #8FA1F8, #5C5EDD)",
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 600,
                        color: "#8C94AA",
                      }}
                    >
                      Eaten
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 54,
                        fontWeight: 800,
                        color: "#1E243B",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {eatenKcal}{" "}
                      <span
                        style={{
                          fontSize: 28,
                          fontWeight: 600,
                          color: "#8C94AA",
                        }}
                      >
                        kcal
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                  <div
                    style={{
                      width: 10,
                      height: 86,
                      borderRadius: 999,
                      background: "linear-gradient(180deg, #FE95B6, #FF5287)",
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 600,
                        color: "#8C94AA",
                      }}
                    >
                      Burned
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_DISPLAY,
                        fontSize: 54,
                        fontWeight: 800,
                        color: "#1E243B",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {burnedKcal}{" "}
                      <span
                        style={{
                          fontSize: 28,
                          fontWeight: 600,
                          color: "#8C94AA",
                        }}
                      >
                        kcal
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Animated Calorie Ring */}
              <div
                style={{
                  position: "relative",
                  width: ringSize,
                  height: ringSize,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width={ringSize}
                  height={ringSize}
                  viewBox={`0 0 ${ringSize} ${ringSize}`}
                >
                  <defs>
                    <linearGradient
                      id="storyRingGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#8FA1F8" />
                      <stop offset="55%" stopColor="#6574E8" />
                      <stop offset="100%" stopColor="#4652D9" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke="#E8ECF7"
                    strokeWidth={stroke - 4}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke="url(#storyRingGrad)"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    transform={`rotate(-90 ${cx} ${cy})`}
                  />
                  <circle cx={tipX} cy={tipY} r={8.5} fill="#FFFFFF" />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 66,
                      fontWeight: 800,
                      color: "#3945B8",
                      lineHeight: 1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {kcalLeft}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 26,
                      fontWeight: 700,
                      color: "#8E96AB",
                    }}
                  >
                    kcal left
                  </div>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                height: 2,
                backgroundColor: "#EEF1F8",
                margin: "40px 0 36px",
              }}
            />

            {/* 3 Animated Macro Bars */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 28,
              }}
            >
              {[
                {
                  name: "Carbs",
                  left: "34g left",
                  target: 74,
                  track: "#E6EAFA",
                  fill: "linear-gradient(90deg, #8FA1F8, #5C5EDD)",
                },
                {
                  name: "Protein",
                  left: "43g left",
                  target: 62,
                  track: "#FCE6EE",
                  fill: "linear-gradient(90deg, #FE95B6, #FF5287)",
                },
                {
                  name: "Fat",
                  left: "22g left",
                  target: 68,
                  track: "#FDF0DD",
                  fill: "linear-gradient(90deg, #FFD384, #FA9E68)",
                },
              ].map((m, idx) => {
                const widthPct = interpolate(
                  frame,
                  [20 + idx * 5, 58 + idx * 4],
                  [8, m.target],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.22, 1, 0.36, 1),
                  }
                );
                return (
                  <div key={m.name}>
                    <div
                      style={{
                        fontSize: 30,
                        fontWeight: 800,
                        color: "#1E243B",
                      }}
                    >
                      {m.name}
                    </div>
                    <div
                      style={{
                        marginTop: 14,
                        height: 14,
                        borderRadius: 999,
                        backgroundColor: m.track,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${widthPct}%`,
                          height: "100%",
                          borderRadius: 999,
                          background: m.fill,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        fontSize: 24,
                        fontWeight: 700,
                        color: "#8C94AA",
                      }}
                    >
                      {m.left}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Supporting Caption */}
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "#4C556E",
            textAlign: "center",
          }}
        >
          Sinkron Otomatis: Kalori, Makro &amp; Hidrasi
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
