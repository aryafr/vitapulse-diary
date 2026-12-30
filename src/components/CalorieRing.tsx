import { motion } from 'framer-motion';
import type { ThemeMode } from '../types/diary';

interface CalorieRingProps {
  kcalLeft: number;
  progressRatio: number;
  theme: ThemeMode;
  size?: number;
}

/**
 * Signature glowing gradient circular calorie progress ring matching the reference:
 * smooth animated SVG arc + glowing end cap bead + centered tabular count.
 */
export function CalorieRing({
  kcalLeft,
  progressRatio,
  theme,
  size = 116,
}: CalorieRingProps) {
  const isNight = theme === 'night';
  const strokeWidth = 10;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0.06, Math.min(1, progressRatio));
  const dashOffset = circumference * (1 - clamped);

  // Compute end-cap glowing white dot position along arc
  const angleRad = (clamped * 360 - 90) * (Math.PI / 180);
  const cx = size / 2;
  const cy = size / 2;
  const capX = cx + radius * Math.cos(angleRad);
  const capY = cy + radius * Math.sin(angleRad);

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="vitaRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8FA1F8" />
            <stop offset="55%" stopColor="#6574E8" />
            <stop offset="100%" stopColor="#4652D9" />
          </linearGradient>
          <filter id="ringGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="3.5"
              floodColor="#5C5EDD"
              floodOpacity="0.35"
            />
          </filter>
        </defs>

        {/* Soft outer track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={isNight ? 'rgba(255,255,255,0.1)' : '#E8ECF7'}
          strokeWidth={strokeWidth - 2}
        />

        {/* Animated gradient progress arc */}
        <motion.circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="url(#vitaRingGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: dashOffset }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          transform={`rotate(-90 ${cx} ${cy})`}
          filter="url(#ringGlow)"
        />

        {/* Crisp white highlight dot at arc tip */}
        <motion.circle
          cx={capX}
          cy={capY}
          r={3.2}
          fill="#FFFFFF"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        />
      </svg>

      {/* Center Readout */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          key={kcalLeft}
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`font-display tabular-nums text-[23px] leading-none font-bold tracking-tight ${
            isNight ? 'text-[#A5B4FC]' : 'text-[#3945B8]'
          }`}
        >
          {kcalLeft}
        </motion.span>
        <span
          className={`mt-1 text-[10px] font-semibold ${
            isNight ? 'text-white/55' : 'text-[#8E96AB]'
          }`}
        >
          kcal left
        </span>
      </div>
    </div>
  );
}
