import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type PastelBackdropProps = {
  readonly mode?: "day" | "night";
};

export const PastelBackdrop: React.FC<PastelBackdropProps> = ({
  mode = "day",
}) => {
  const frame = useCurrentFrame();
  const isNight = mode === "night";

  const orb1Y = Math.sin(frame / 18) * 18;
  const orb2Y = Math.cos(frame / 22) * 22;
  const orb3Y = Math.sin(frame / 26 + 1.4) * 16;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isNight ? "#0E1222" : "#F4F6FB",
        backgroundImage: isNight
          ? "radial-gradient(circle at 18% 14%, rgba(92, 94, 221, 0.34) 0%, transparent 45%), radial-gradient(circle at 86% 24%, rgba(255, 82, 135, 0.24) 0%, transparent 44%), radial-gradient(circle at 50% 88%, rgba(74, 216, 176, 0.2) 0%, transparent 50%)"
          : "radial-gradient(circle at 14% 12%, rgba(255, 178, 149, 0.32) 0%, transparent 45%), radial-gradient(circle at 88% 18%, rgba(115, 138, 230, 0.26) 0%, transparent 46%), radial-gradient(circle at 82% 84%, rgba(254, 149, 182, 0.24) 0%, transparent 48%), radial-gradient(circle at 18% 85%, rgba(143, 161, 248, 0.22) 0%, transparent 46%)",
        overflow: "hidden",
      }}
    >
      {/* Floating Pastel Coral-Pink Orb (clear of headlines across all scenes) */}
      <div
        style={{
          position: "absolute",
          top: 58,
          right: 54,
          width: 74,
          height: 74,
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #FFB295 0%, #FE95B6 100%)",
          opacity: isNight ? 0.36 : 0.72,
          translate: `0px ${orb1Y}px`,
        }}
      />

      {/* Hollow Indigo Ring Top-Left */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: -26,
          width: 120,
          height: 120,
          borderRadius: "9999px",
          border: isNight
            ? "10px solid rgba(143, 161, 248, 0.24)"
            : "10px solid rgba(143, 161, 248, 0.42)",
          translate: `0px ${orb2Y}px`,
        }}
      />

      {/* Hollow Mint/Indigo Ring Bottom-Right */}
      <div
        style={{
          position: "absolute",
          bottom: 240,
          right: 54,
          width: 96,
          height: 96,
          borderRadius: "9999px",
          border: isNight
            ? "9px solid rgba(74, 216, 176, 0.28)"
            : "9px solid rgba(115, 138, 230, 0.38)",
          translate: `0px ${orb3Y}px`,
        }}
      />

      {/* Subtle Soft Dot Bottom-Left */}
      <div
        style={{
          position: "absolute",
          bottom: 390,
          left: 84,
          width: 38,
          height: 38,
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #FE95B6 0%, #FF5287 100%)",
          opacity: interpolate(Math.sin(frame / 15), [-1, 1], [0.45, 0.8]),
        }}
      />
    </AbsoluteFill>
  );
};
