import type { MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MEAL_SLOT_META } from '../data/nutrition';
import type { LoggedMealEntry, MealSlotId } from '../types/diary';
import { AnimatedNumber } from './AnimatedNumber';

interface SculptedMealCardProps {
  slot: MealSlotId;
  entries: LoggedMealEntry[];
  size?: 'compact' | 'showcase';
  onClick: () => void;
}

/**
 * Iconic sculpted top-right arc meal card (`rounded-tr-[54px]`)
 * with 3D clay food illustration breaking cleanly out of the top-left corner
 * and subtle 2.5D layered tilt parallax on pointer hover.
 */
export function SculptedMealCard({
  slot,
  entries,
  size = 'compact',
  onClick,
}: SculptedMealCardProps) {
  const meta = MEAL_SLOT_META[slot];
  const totalKcal = entries.reduce((s, e) => s + e.kcal, 0);
  const isEmpty = entries.length === 0;
  const isShowcase = size === 'showcase';

  // 2.5D Layered Tilt Parallax
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [8, -8]), {
    stiffness: 260,
    damping: 22,
  });
  const clayShiftX = useSpring(useTransform(normX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 260,
    damping: 22,
  });
  const clayShiftY = useSpring(useTransform(normY, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 22,
  });

  function handleMouseMove(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    normX.set(px);
    normY.set(py);
  }

  function handleMouseLeave() {
    normX.set(0);
    normY.set(0);
  }

  const summaryLines = isEmpty
    ? [`Rekomendasi:`, `${meta.recommendedKcal} kcal`]
    : entries.slice(0, 3).map((e) => e.shortName);

  return (
    <motion.button
      type="button"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      onClick={onClick}
      style={{
        background: meta.gradient,
        boxShadow: `0 18px 34px -10px ${meta.shadowColor}`,
        rotateX,
        rotateY,
        transformPerspective: 700,
      }}
      className={`meal-card-sculpted relative flex shrink-0 snap-start cursor-pointer flex-col justify-between text-left text-white select-none ${
        isShowcase
          ? 'mt-9 h-[226px] w-[152px] px-3.5 pt-13 pb-4'
          : 'mt-7 h-[182px] w-[124px] px-3 pt-10 pb-3 sm:w-[130px] lg:h-[178px] lg:w-[118px]'
      }`}
    >
      {/* Subtle glossy dome highlight behind floating 3D clay icon */}
      <div
        className={`pointer-events-none absolute rounded-full bg-white/18 blur-[1px] ${
          isShowcase ? '-top-5 left-2 h-15 w-15' : '-top-4 left-1.5 h-12 w-12'
        }`}
      />

      {/* 3D Clay Food Illustration Overflowing Top Edge with Layered Parallax */}
      <motion.div
        style={{ x: clayShiftX, y: clayShiftY }}
        className={`pointer-events-none absolute ${
          isShowcase
            ? '-top-10 left-2.5 h-[70px] w-[70px]'
            : '-top-7 left-2 h-[54px] w-[54px]'
        }`}
      >
        <motion.img
          src={meta.image}
          alt={meta.label}
          decoding="async"
          animate={{ y: [0, -3.5, 0] }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: slot === 'lunch' ? 0.5 : slot === 'snack' ? 1 : 0,
          }}
          className="h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.22)]"
        />
      </motion.div>

      <div>
        <h4
          className={`font-display leading-tight font-bold tracking-tight ${
            isShowcase ? 'text-[17px]' : 'text-[13.5px]'
          }`}
        >
          {meta.label}
        </h4>
        <div
          className={`mt-1.5 space-y-0.5 leading-snug text-white/88 ${
            isShowcase ? 'text-[11px]' : 'text-[9.5px]'
          }`}
        >
          {summaryLines.map((line, i) => (
            <p key={i} className="truncate font-medium">
              {line}
            </p>
          ))}
        </div>
      </div>

      {/* Bottom Metric or Crisp White Plus Circle */}
      <div className="pt-2">
        {isEmpty ? (
          <div
            className={`flex items-center justify-center rounded-full bg-white text-[#FF5287] shadow-md ${
              isShowcase ? 'h-9 w-9' : 'h-8 w-8'
            }`}
          >
            <Plus className={isShowcase ? 'h-5 w-5 stroke-[2.8]' : 'h-4 w-4 stroke-[2.8]'} />
          </div>
        ) : (
          <div className="flex items-baseline gap-1">
            <span
              className={`font-display leading-none font-bold ${
                isShowcase ? 'text-[26px]' : 'text-[20px]'
              }`}
            >
              <AnimatedNumber value={totalKcal} />
            </span>
            <span
              className={`font-medium text-white/85 ${
                isShowcase ? 'text-[11.5px]' : 'text-[9.5px]'
              }`}
            >
              kcal
            </span>
          </div>
        )}
      </div>
    </motion.button>
  );
}
