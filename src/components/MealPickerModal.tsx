import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { FOOD_CATALOG, MEAL_SLOT_META } from '../data/nutrition';
import type { FoodCatalogItem, LoggedMealEntry, MealSlotId } from '../types/diary';

interface MealPickerModalProps {
  slot: MealSlotId | null;
  loggedEntries: LoggedMealEntry[];
  onClose: () => void;
  onAddFood: (food: FoodCatalogItem, slot: MealSlotId) => void;
  onRemoveEntry: (entryId: string) => void;
}

export function MealPickerModal({
  slot,
  loggedEntries,
  onClose,
  onAddFood,
  onRemoveEntry,
}: MealPickerModalProps) {
  const [query, setQuery] = useState('');

  if (!slot) return null;

  const meta = MEAL_SLOT_META[slot];
  const slotEntries = loggedEntries.filter((e) => e.slot === slot);
  const slotTotal = slotEntries.reduce((s, e) => s + e.kcal, 0);

  const q = query.trim().toLowerCase();
  const catalog = FOOD_CATALOG.filter((f) => {
    if (!q) return f.category === slot;
    return (
      f.name.toLowerCase().includes(q) ||
      f.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="no-scrollbar max-h-[88vh] w-full max-w-[420px] overflow-y-auto rounded-t-[32px] bg-[#F6F8FC] text-[#1E243B] shadow-2xl sm:rounded-[32px]"
        >
          {/* Gradient Header */}
          <div
            style={{ background: meta.gradient }}
            className="relative flex items-center gap-3.5 px-5 pt-5 pb-5 text-white"
          >
            <img
              src={meta.image}
              alt={meta.label}
              className="h-14 w-14 shrink-0 object-contain drop-shadow-md"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold text-white/80">
                Catat Nutrisi Harian
              </div>
              <h3 className="font-display text-[21px] font-bold">{meta.label}</h3>
              <p className="text-[12px] font-semibold text-white/90">
                Tercatat: {slotTotal} kcal (target ±{meta.recommendedKcal} kcal)
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 p-5">
            {/* Already Logged Items in this Slot */}
            {slotEntries.length > 0 && (
              <div>
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#8C94AA]">
                  Sudah Tercatat ({slotEntries.length})
                </div>
                <div className="space-y-2">
                  {slotEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between rounded-2xl bg-white px-3.5 py-2.5 shadow-xs"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[12.5px] font-bold">
                          {entry.name}
                        </div>
                        <div className="text-[10.5px] text-[#8C94AA]">
                          {entry.kcal} kcal • C {entry.carbsG}g • P {entry.proteinG}g • F{' '}
                          {entry.fatG}g
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveEntry(entry.id)}
                        aria-label="Hapus item"
                        className="ml-2 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-rose-50 text-rose-500 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Search & Add Catalog */}
            <div>
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C94AA]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari menu sehat atau Nusantara (salmon, oat, soto)..."
                  className="w-full rounded-full border border-black/8 bg-white py-2.5 pr-4 pl-10 text-[12px] font-medium focus:border-[#5C5EDD] focus:outline-none"
                />
              </div>

              <div className="mt-3 space-y-2">
                {catalog.map((food) => (
                  <div
                    key={food.id}
                    className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3 shadow-xs"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-[12.5px] font-bold text-[#1E243B]">
                        {food.name}
                      </div>
                      <div className="text-[10.5px] text-[#8C94AA]">
                        {food.serving} •{' '}
                        <strong className="text-[#5C5EDD]">{food.kcal} kcal</strong> • P{' '}
                        {food.proteinG}g
                      </div>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => onAddFood(food, slot)}
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#738AE6] to-[#5C5EDD] text-white shadow-sm"
                    >
                      <Plus className="h-4 w-4 stroke-[2.6]" />
                    </motion.button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
