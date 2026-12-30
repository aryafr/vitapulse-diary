import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flame,
  Minus,
  Plus,
  Scale,
  Utensils,
} from 'lucide-react';
import {
  DIET_PROGRAMS,
  MEAL_SLOT_ORDER,
  formatShortDate,
  getDateIsoOffset,
} from '../data/nutrition';
import { computeDayTotals } from '../lib/diaryStore';
import type {
  BodyMetrics,
  DayDiaryRecord,
  DietProgram,
  MealSlotId,
  ThemeMode,
} from '../types/diary';
import { AnimatedNumber } from './AnimatedNumber';
import { CalorieRing } from './CalorieRing';
import { SculptedMealCard } from './SculptedMealCard';

const SHORT_DAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

interface DiaryViewProps {
  day: DayDiaryRecord;
  daysByDate: Record<string, DayDiaryRecord>;
  dateOffset: number;
  program: DietProgram;
  body: BodyMetrics;
  theme: ThemeMode;
  onShiftDate: (delta: number) => void;
  onSelectDateOffset: (offset: number) => void;
  onSelectMealSlot: (slot: MealSlotId) => void;
  onCycleProgram: () => void;
  onAdjustWater: (deltaMl: number) => void;
  onOpenBodyTab: () => void;
  onOpenNutritionTab: () => void;
}

export function DiaryView({
  day,
  daysByDate,
  dateOffset,
  program,
  body,
  theme,
  onShiftDate,
  onSelectDateOffset,
  onSelectMealSlot,
  onCycleProgram,
  onAdjustWater,
  onOpenBodyTab,
  onOpenNutritionTab,
}: DiaryViewProps) {
  const isNight = theme === 'night';
  const totals = computeDayTotals(day, program);
  const waterPct = Math.min(100, Math.round((day.waterMl / program.waterGoalMl) * 100));
  const bmi = (body.weightKg / Math.pow(body.heightCm / 100, 2)).toFixed(1);

  const cardBg = isNight
    ? 'bg-[#171D34] border-white/8 text-white shadow-[0_14px_34px_rgba(0,0,0,0.35)]'
    : 'bg-white border-white text-[#1E243B] shadow-[0_14px_36px_rgba(92,94,221,0.08)]';
  const subText = isNight ? 'text-white/55' : 'text-[#8C94AA]';

  return (
    <div className="space-y-4 pb-28">
      {/* Top Header: My Diary + Date Switcher */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <h1
          className={`font-display text-[23px] font-bold tracking-tight sm:text-[24px] ${
            isNight ? 'text-white' : 'text-[#1E243B]'
          }`}
        >
          My Diary
        </h1>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onShiftDate(-1)}
            aria-label="Hari sebelumnya"
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition active:scale-95 ${
              isNight ? 'hover:bg-white/10 text-white/75' : 'hover:bg-black/5 text-[#586079]'
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-semibold ${
              isNight ? 'bg-white/8 text-white/90' : 'bg-white/70 text-[#2D3550]'
            }`}
          >
            <Calendar className="h-3.5 w-3.5 text-[#5C5EDD]" />
            <span>{formatShortDate(day.dateIso)}</span>
          </div>
          <button
            type="button"
            onClick={() => onShiftDate(1)}
            aria-label="Hari berikutnya"
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition active:scale-95 ${
              isNight ? 'hover:bg-white/10 text-white/75' : 'hover:bg-black/5 text-[#586079]'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 7-Day Interactive Mini Calendar Strip */}
      <div className="grid grid-cols-7 gap-1">
        {[-3, -2, -1, 0, 1, 2, 3].map((rel) => {
          const targetOffset = dateOffset + rel;
          const iso = getDateIsoOffset(targetOffset);
          const dObj = new Date(iso + 'T12:00:00');
          const dayLabel = SHORT_DAYS_ID[dObj.getDay()];
          const dateNum = dObj.getDate();
          const rec = daysByDate[iso];
          const hasMeals = Boolean(rec && rec.meals.length > 0);
          const waterDone = Boolean(rec && rec.waterMl >= program.waterGoalMl);
          const isSelected = rel === 0;
          const isToday = targetOffset === 0;

          return (
            <button
              key={iso}
              type="button"
              onClick={() => onSelectDateOffset(targetOffset)}
              className={`flex cursor-pointer flex-col items-center rounded-2xl py-1.5 transition active:scale-95 ${
                isSelected
                  ? 'bg-[#5C5EDD] text-white shadow-[0_8px_18px_-6px_rgba(92,94,221,0.55)]'
                  : isNight
                    ? 'bg-white/5 text-white/70 hover:bg-white/10'
                    : 'bg-white/65 text-[#4C556E] hover:bg-white'
              }`}
            >
              <span
                className={`text-[9px] font-semibold ${
                  isSelected ? 'text-white/80' : subText
                }`}
              >
                {isToday ? 'Hari' : dayLabel}
              </span>
              <span className="font-display mt-0.5 tabular-nums text-[12.5px] leading-none font-bold">
                {dateNum}
              </span>
              <span
                className={`mt-1 h-1.5 w-1.5 rounded-full ${
                  waterDone
                    ? isSelected
                      ? 'bg-[#6EE7B7]'
                      : 'bg-emerald-400'
                    : hasMeals
                      ? isSelected
                        ? 'bg-[#FFB295]'
                        : 'bg-[#5C5EDD]'
                      : isSelected
                        ? 'bg-white/35'
                        : isNight
                          ? 'bg-white/12'
                          : 'bg-black/10'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Section 1: Active Diet Program + Sculpted Calorie Summary Card */}
      <div>
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h2
            className={`font-display truncate text-[15px] font-bold ${
              isNight ? 'text-white/92' : 'text-[#232940]'
            }`}
          >
            {program.name}
          </h2>
          <button
            type="button"
            onClick={onCycleProgram}
            title={`Ganti program (${DIET_PROGRAMS.length} pilihan)`}
            className="flex shrink-0 cursor-pointer items-center gap-1 py-1 text-[12px] font-semibold text-[#5C5EDD] transition hover:opacity-80 active:scale-95"
          >
            <span>Ganti Program</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Sculpted White Summary Card with Signature Top-Right Curve */}
        <div className={`card-sculpted border p-4 ${cardBg}`}>
          <div className="flex items-center justify-between gap-2">
            {/* Left Stack: Eaten & Burned */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-1 rounded-full bg-gradient-to-b from-[#8FA1F8] to-[#5C5EDD]" />
                <div>
                  <div className={`text-[11px] font-medium ${subText}`}>Eaten</div>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#738AE6]/15 text-[#5C5EDD]">
                      <Utensils className="h-3 w-3" />
                    </span>
                    <span className="font-display text-[17px] font-bold">
                      <AnimatedNumber value={totals.eatenKcal} />
                    </span>
                    <span className={`text-[10.5px] font-medium ${subText}`}>kcal</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="h-9 w-1 rounded-full bg-gradient-to-b from-[#FE95B6] to-[#FF5287]" />
                <div>
                  <div className={`text-[11px] font-medium ${subText}`}>Burned</div>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FF5287]/15 text-[#FF5287]">
                      <Flame className="h-3 w-3" />
                    </span>
                    <span className="font-display text-[17px] font-bold">
                      <AnimatedNumber value={totals.burnedKcal} />
                    </span>
                    <span className={`text-[10.5px] font-medium ${subText}`}>kcal</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Animated Calorie Ring */}
            <CalorieRing
              kcalLeft={totals.kcalLeft}
              progressRatio={totals.progressRatio}
              theme={theme}
              size={112}
            />
          </div>

          {/* Divider */}
          <div
            className={`my-3.5 h-px w-full ${
              isNight ? 'bg-white/8' : 'bg-[#EEF1F8]'
            }`}
          />

          {/* 3 Live Macro Progress Bars */}
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                label: 'Carbs',
                left: `${totals.carbsLeftG}g left`,
                pct: Math.min(100, (totals.carbsG / program.carbsGoalG) * 100),
                track: isNight ? 'bg-white/10' : 'bg-[#E6EAFA]',
                fill: 'linear-gradient(90deg, #8FA1F8, #5C5EDD)',
              },
              {
                label: 'Protein',
                left: `${totals.proteinLeftG}g left`,
                pct: Math.min(100, (totals.proteinG / program.proteinGoalG) * 100),
                track: isNight ? 'bg-white/10' : 'bg-[#FCE6EE]',
                fill: 'linear-gradient(90deg, #FE95B6, #FF5287)',
              },
              {
                label: 'Fat',
                left: `${totals.fatLeftG}g left`,
                pct: Math.min(100, (totals.fatG / program.fatGoalG) * 100),
                track: isNight ? 'bg-white/10' : 'bg-[#FDF0DD]',
                fill: 'linear-gradient(90deg, #FFD384, #FA9E68)',
              },
            ].map((macro) => (
              <div key={macro.label}>
                <div className="text-[11.5px] font-bold">{macro.label}</div>
                <div
                  className={`mt-1.5 h-1.5 w-full overflow-hidden rounded-full ${macro.track}`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(8, macro.pct)}%` }}
                    transition={{ type: 'spring', stiffness: 160, damping: 22 }}
                    style={{ background: macro.fill }}
                    className="h-full rounded-full"
                  />
                </div>
                <div className={`mt-1 text-[10px] font-semibold ${subText}`}>
                  {macro.left}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 2: Meals Today — Horizontal Sculpted 3D Clay Cards */}
      <div>
        <div className="mb-1 flex items-center justify-between">
          <h2
            className={`font-display text-[15px] font-bold ${
              isNight ? 'text-white/92' : 'text-[#232940]'
            }`}
          >
            Meals today
          </h2>
          <button
            type="button"
            onClick={onOpenNutritionTab}
            className="flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#5C5EDD] transition hover:opacity-80"
          >
            <span>Customize</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-3 overflow-x-auto px-4 pt-2 pb-3 sm:-mx-5 sm:scroll-pl-5 sm:px-5">
          {MEAL_SLOT_ORDER.map((slot) => (
            <SculptedMealCard
              key={slot}
              slot={slot}
              entries={day.meals.filter((m) => m.slot === slot)}
              size="compact"
              onClick={() => onSelectMealSlot(slot)}
            />
          ))}
        </div>
      </div>

      {/* Section 3: Body Measurement & Hydration */}
      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <h2
            className={`font-display text-[15px] font-bold ${
              isNight ? 'text-white/92' : 'text-[#232940]'
            }`}
          >
            Body measurement
          </h2>
          <button
            type="button"
            onClick={onOpenBodyTab}
            className="flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#5C5EDD] transition hover:opacity-80"
          >
            <span>Today</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Body Weight & BMI Mini Card */}
          <button
            type="button"
            onClick={onOpenBodyTab}
            className={`card-sculpted cursor-pointer border p-3.5 text-left transition hover:-translate-y-0.5 ${cardBg}`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#5C5EDD]">
              <Scale className="h-3.5 w-3.5" />
              <span>Berat Tubuh</span>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-display text-[22px] font-bold">
                {body.weightKg}
              </span>
              <span className={`text-[11px] font-semibold ${subText}`}>kg</span>
            </div>
            <div className={`mt-1 text-[10px] font-semibold ${subText}`}>
              BMI {bmi} • Target {body.targetWeightKg}kg
            </div>
          </button>

          {/* Interactive Water Hydration Card */}
          <div className={`card-sculpted border p-3.5 ${cardBg}`}>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[11px] font-semibold text-[#3B82F6]">
                <Droplets className="h-3.5 w-3.5" />
                Hidrasi
              </span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold ${
                  waterPct >= 100
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : subText
                }`}
              >
                {waterPct >= 100 ? '100% ✓' : `${waterPct}%`}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-display text-[22px] font-bold">
                <AnimatedNumber value={day.waterMl} />
              </span>
              <span className={`text-[10.5px] font-semibold ${subText}`}>ml</span>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onAdjustWater(-250)}
                aria-label="Kurangi 250ml"
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition active:scale-90 ${
                  isNight ? 'bg-white/10 text-white' : 'bg-[#EEF1F8] text-[#3945B8]'
                }`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAdjustWater(250)}
                aria-label="Tambah 250ml"
                className="flex h-8 flex-1 cursor-pointer items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#738AE6] to-[#5C5EDD] text-[11px] font-bold text-white shadow-xs transition active:scale-95"
              >
                <Plus className="h-3.5 w-3.5" />
                250ml
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
