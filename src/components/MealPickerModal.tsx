import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { FOOD_CATALOG, MEAL_SLOT_META } from '../data/nutrition';
import type {
  FoodCatalogItem,
  LoggedMealEntry,
  MealSlotId,
  ThemeMode,
} from '../types/diary';

interface MealPickerModalProps {
  slot: MealSlotId | null;
  loggedEntries: LoggedMealEntry[];
  theme: ThemeMode;
  onClose: () => void;
  onAddFood: (food: FoodCatalogItem, slot: MealSlotId) => void;
  onRemoveEntry: (entryId: string) => void;
}

export function MealPickerModal({
  slot,
  loggedEntries,
  theme,
  onClose,
  onAddFood,
  onRemoveEntry,
}: MealPickerModalProps) {
  const [query, setQuery] = useState('');
  const isNight = theme === 'night';

  const meta = slot ? MEAL_SLOT_META[slot] : null;
  const slotEntries = slot ? loggedEntries.filter((e) => e.slot === slot) : [];
  const slotTotal = slotEntries.reduce((s, e) => s + e.kcal, 0);

  const q = query.trim().toLowerCase();
  const catalog = slot
    ? FOOD_CATALOG.filter((f) => {
        if (!q) return f.category === slot;
        return (
          f.name.toLowerCase().includes(q) ||
          f.tags.some((t) => t.toLowerCase().includes(q))
        );
      })
    : [];

  return (
    <AnimatePresence>
      {slot && meta && (
        <motion.div
          key="meal-picker-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <motion.div
            key="meal-picker-sheet"
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 48, opacity: 0 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.45 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 95 || info.velocity.y > 450) {
                onClose();
              }
            }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Catat ${meta.label}`}
            className={`no-scrollbar max-h-[88dvh] w-full max-w-[420px] overflow-y-auto overscroll-contain rounded-t-[32px] shadow-2xl sm:rounded-[32px] ${
              isNight
                ? 'bg-[#12172B] text-white'
                : 'bg-[#F6F8FC] text-[#1E243B]'
            }`}
          >
            {/* Gradient Header */}
            <div
              style={{ background: meta.gradient }}
              className="relative px-5 pt-3 pb-5 text-white sm:pt-5"
            >
              {/* Mobile Sheet Drag Indicator */}
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/40 sm:hidden" />

              <div className="flex items-center gap-3.5">
                <img
                  src={meta.image}
                  alt={meta.label}
                  className="h-14 w-14 shrink-0 object-contain drop-shadow-md"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold text-white/80">
                    Catat Nutrisi Harian
                  </div>
                  <h3 className="font-display text-[21px] font-bold">
                    {meta.label}
                  </h3>
                  <p className="text-[12px] font-semibold text-white/90">
                    Tercatat: {slotTotal} kcal (target ±{meta.recommendedKcal}{' '}
                    kcal)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30 active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="pb-safe space-y-4 p-5">
              {/* Already Logged Items in this Slot */}
              {slotEntries.length > 0 && (
                <div>
                  <div
                    className={`mb-2 text-[11px] font-bold uppercase tracking-wider ${
                      isNight ? 'text-white/50' : 'text-[#8C94AA]'
                    }`}
                  >
                    Sudah Tercatat ({slotEntries.length})
                  </div>
                  <div className="space-y-2">
                    {slotEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 shadow-xs ${
                          isNight
                            ? 'border border-white/8 bg-[#1A213C]'
                            : 'bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[12.5px] font-bold">
                            {entry.name}
                          </div>
                          <div
                            className={`text-[10.5px] ${
                              isNight ? 'text-white/55' : 'text-[#8C94AA]'
                            }`}
                          >
                            {entry.kcal} kcal • C {entry.carbsG}g • P{' '}
                            {entry.proteinG}g • F {entry.fatG}g
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(entry.id)}
                          aria-label="Hapus item"
                          className="ml-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-rose-500/12 text-rose-500 transition hover:bg-rose-500/20 active:scale-90"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Search & Add Catalog */}
              <div>
                <div className="relative">
                  <Search
                    className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                      isNight ? 'text-white/45' : 'text-[#8C94AA]'
                    }`}
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari menu (salmon, oat, soto)..."
                    className={`w-full rounded-full border py-2.5 pr-4 pl-10 text-[16px] font-medium focus:outline-none sm:text-[13px] ${
                      isNight
                        ? 'border-white/12 bg-[#1A213C] text-white placeholder-white/40 focus:border-[#8FA1F8]'
                        : 'border-black/8 bg-white text-[#1E243B] placeholder-[#8C94AA] focus:border-[#5C5EDD]'
                    }`}
                  />
                </div>

                <div className="mt-3 space-y-2">
                  {catalog.map((food) => (
                    <div
                      key={food.id}
                      className={`flex items-center justify-between gap-2 rounded-2xl p-3 shadow-xs ${
                        isNight
                          ? 'border border-white/8 bg-[#1A213C]'
                          : 'bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[12.5px] font-bold">
                          {food.name}
                        </div>
                        <div
                          className={`text-[10.5px] ${
                            isNight ? 'text-white/55' : 'text-[#8C94AA]'
                          }`}
                        >
                          {food.serving} •{' '}
                          <strong
                            className={
                              isNight ? 'text-[#A5B4FC]' : 'text-[#5C5EDD]'
                            }
                          >
                            {food.kcal} kcal
                          </strong>{' '}
                          • P {food.proteinG}g
                        </div>
                      </div>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onAddFood(food, slot)}
                        aria-label={`Tambah ${food.name}`}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#738AE6] to-[#5C5EDD] text-white shadow-sm"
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
      )}
    </AnimatePresence>
  );
}
