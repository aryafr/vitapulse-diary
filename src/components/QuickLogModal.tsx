import { AnimatePresence, motion } from 'framer-motion';
import { Droplets, Flame, Utensils, X } from 'lucide-react';
import { MEAL_SLOT_META, MEAL_SLOT_ORDER, WORKOUT_CATALOG } from '../data/nutrition';
import type { MealSlotId, WorkoutCatalogItem } from '../types/diary';

interface QuickLogModalProps {
  open: boolean;
  onClose: () => void;
  onPickMealSlot: (slot: MealSlotId) => void;
  onQuickWater: () => void;
  onQuickWorkout: (workout: WorkoutCatalogItem) => void;
}

export function QuickLogModal({
  open,
  onClose,
  onPickMealSlot,
  onQuickWater,
  onQuickWorkout,
}: QuickLogModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] rounded-t-[32px] bg-[#F6F8FC] p-5 text-[#1E243B] shadow-2xl sm:rounded-[32px]"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[19px] font-bold">
                Catat Cepat Hari Ini
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/6"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8C94AA]">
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
                      className="flex cursor-pointer items-center gap-2.5 rounded-2xl p-3 text-left text-white shadow-sm transition hover:scale-[1.02]"
                    >
                      <img
                        src={meta.image}
                        alt={meta.label}
                        className="h-9 w-9 shrink-0 object-contain drop-shadow-sm"
                      />
                      <div>
                        <div className="font-display text-[13px] font-bold">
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

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onQuickWater();
                  onClose();
                }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white py-3 text-[12px] font-bold text-[#3B82F6] shadow-xs hover:bg-blue-50"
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
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white py-3 text-[12px] font-bold text-[#FF5287] shadow-xs hover:bg-rose-50"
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
