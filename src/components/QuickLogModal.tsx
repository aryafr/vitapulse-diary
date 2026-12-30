import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Droplets, Flame, Sparkles, Utensils, X } from 'lucide-react';
import { MEAL_SLOT_META, MEAL_SLOT_ORDER, WORKOUT_CATALOG } from '../data/nutrition';
import type { MealSlotId, ThemeMode, WorkoutCatalogItem } from '../types/diary';

interface QuickLogModalProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
  onOpenAiScan: () => void;
  onPickMealSlot: (slot: MealSlotId) => void;
  onQuickWater: () => void;
  onQuickWorkout: (workout: WorkoutCatalogItem) => void;
}

export function QuickLogModal({
  open,
  theme,
  onClose,
  onOpenAiScan,
  onPickMealSlot,
  onQuickWater,
  onQuickWorkout,
}: QuickLogModalProps) {
  const isNight = theme === 'night';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 48, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 42, opacity: 0, scale: 0.96 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 450) {
                onClose();
              }
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Catat Cepat Hari Ini"
            className={`pb-safe w-full max-w-[390px] rounded-t-[32px] px-5 pt-3 shadow-2xl sm:rounded-[32px] sm:pt-5 ${
              isNight
                ? 'bg-[#12172B] text-white'
                : 'bg-[#F6F8FC] text-[#1E243B]'
            }`}
          >
            {/* Mobile Sheet Drag Indicator */}
            <div
              className={`mx-auto mb-3 h-1 w-10 rounded-full sm:hidden ${
                isNight ? 'bg-white/20' : 'bg-black/15'
              }`}
            />

            <div className="flex items-center justify-between">
              <h3 className="font-display text-[19px] font-bold">
                Catat Cepat Hari Ini
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup"
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition active:scale-95 ${
                  isNight
                    ? 'bg-white/10 text-white hover:bg-white/16'
                    : 'bg-black/6 hover:bg-black/10'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero AI Food Scanner Trigger */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                onClose();
                onOpenAiScan();
              }}
              style={{
                background:
                  'linear-gradient(135deg, #5C5EDD 0%, #7C6DF2 52%, #FF5287 100%)',
                boxShadow: '0 14px 28px -8px rgba(92, 94, 221, 0.45)',
              }}
              className="mt-4 flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl p-3.5 text-left text-white"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-xs">
                  <Camera className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5 font-display text-[14px] font-bold">
                    Scan Makanan AI
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-white/22 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide">
                      <Sparkles className="h-2.5 w-2.5" />
                      Baru
                    </span>
                  </div>
                  <div className="text-[10.5px] text-white/85">
                    Deteksi kalori &amp; makro otomatis dari foto
                  </div>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10.5px] font-extrabold text-[#5C5EDD]">
                Coba
              </span>
            </motion.button>

            <div className="mt-4">
              <div
                className={`mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                  isNight ? 'text-white/50' : 'text-[#8C94AA]'
                }`}
              >
                <Utensils className="h-3.5 w-3.5 text-[#5C5EDD]" />
                Catat Makanan
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {MEAL_SLOT_ORDER.map((slot) => {
                  const meta = MEAL_SLOT_META[slot];
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        onClose();
                        onPickMealSlot(slot);
                      }}
                      style={{ background: meta.gradient }}
                      className="flex cursor-pointer items-center gap-2.5 rounded-2xl p-3 text-left text-white shadow-sm transition hover:scale-[1.02] active:scale-[0.97]"
                    >
                      <img
                        src={meta.image}
                        alt={meta.label}
                        className="h-9 w-9 shrink-0 object-contain drop-shadow-sm"
                      />
                      <div className="min-w-0">
                        <div className="font-display truncate text-[13px] font-bold">
                          {meta.label}
                        </div>
                        <div className="text-[10px] text-white/85">
                          ±{meta.recommendedKcal} kcal
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 mb-2 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onQuickWater();
                  onClose();
                }}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl py-3.5 text-[12px] font-bold text-[#3B82F6] shadow-xs transition active:scale-[0.97] ${
                  isNight
                    ? 'border border-white/8 bg-[#1A213C] hover:bg-[#222B4D]'
                    : 'bg-white hover:bg-blue-50'
                }`}
              >
                <Droplets className="h-4 w-4" />
                +250 ml Air
              </button>
              <button
                type="button"
                onClick={() => {
                  onQuickWorkout(WORKOUT_CATALOG[2]);
                  onClose();
                }}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl py-3.5 text-[12px] font-bold text-[#FF5287] shadow-xs transition active:scale-[0.97] ${
                  isNight
                    ? 'border border-white/8 bg-[#1A213C] hover:bg-[#222B4D]'
                    : 'bg-white hover:bg-rose-50'
                }`}
              >
                <Flame className="h-4 w-4" />
                +HIIT (240 kcal)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
