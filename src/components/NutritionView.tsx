import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Sparkles } from 'lucide-react';
import { FOOD_CATALOG, MEAL_SLOT_META } from '../data/nutrition';
import { getSmartMealRecommendations } from '../lib/diaryStore';
import type { FoodCatalogItem, MealSlotId, ThemeMode } from '../types/diary';

interface NutritionViewProps {
  kcalLeft: number;
  theme: ThemeMode;
  onQuickAddFood: (food: FoodCatalogItem, slot: MealSlotId) => void;
}

export function NutritionView({
  kcalLeft,
  theme,
  onQuickAddFood,
}: NutritionViewProps) {
  const isNight = theme === 'night';
  const [query, setQuery] = useState('');
  const [filterSlot, setFilterSlot] = useState<'all' | MealSlotId>('all');

  const smartRecs = getSmartMealRecommendations(kcalLeft);
  const q = query.trim().toLowerCase();
  const filtered = FOOD_CATALOG.filter((f) => {
    if (filterSlot !== 'all' && f.category !== filterSlot) return false;
    if (!q) return true;
    return (
      f.name.toLowerCase().includes(q) ||
      f.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const cardBg = isNight
    ? 'bg-[#171D34] border-white/8 text-white'
    : 'bg-white border-white text-[#1E243B] shadow-[0_10px_28px_rgba(92,94,221,0.08)]';
  const subText = isNight ? 'text-white/55' : 'text-[#8C94AA]';

  return (
    <div className="space-y-4 pb-28">
      <div className="pt-1">
        <h1 className="font-display text-[23px] font-bold tracking-tight">
          Smart Nutrisi
        </h1>
        <p className={`text-[11.5px] ${subText}`}>
          Sisa kuota hari ini:{' '}
          <strong className="text-[#5C5EDD]">{kcalLeft} kcal</strong>
        </p>
      </div>

      {/* Smart Remaining Calorie Recommendation Card */}
      <div
        style={{
          background: 'linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)',
          boxShadow: '0 16px 32px rgba(92, 94, 221, 0.28)',
        }}
        className="card-sculpted p-4 text-white"
      >
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-white/85">
          <Sparkles className="h-3.5 w-3.5 text-[#FFD384]" />
          Cocok Untuk Sisa {kcalLeft} kcal Anda
        </div>
        <div className="mt-2.5 space-y-2">
          {smartRecs.slice(0, 2).map((food) => (
            <div
              key={food.id}
              className="flex items-center justify-between gap-2 rounded-2xl bg-white/15 px-3 py-2 backdrop-blur-xs"
            >
              <div className="min-w-0">
                <div className="truncate text-[12px] font-bold">{food.name}</div>
                <div className="text-[10px] text-white/80">
                  {food.kcal} kcal • Protein {food.proteinG}g
                </div>
              </div>
              <button
                type="button"
                onClick={() => onQuickAddFood(food, food.category)}
                className="shrink-0 cursor-pointer rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#5C5EDD] transition active:scale-95"
              >
                + Catat
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="relative">
        <Search className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${subText}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari makanan (salmon, gado-gado, tempe)..."
          className={`w-full rounded-full border py-2.5 pr-4 pl-10 text-[16px] font-medium focus:outline-none sm:text-[13px] ${
            isNight
              ? 'border-white/12 bg-[#171D34] text-white placeholder-white/40 focus:border-[#8FA1F8]'
              : 'border-black/6 bg-white text-[#1E243B] placeholder-[#9BA3B8] focus:border-[#5C5EDD]'
          }`}
        />
      </div>

      <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-0.5 sm:-mx-5 sm:px-5">
        {(['all', 'breakfast', 'lunch', 'snack', 'dinner'] as const).map((slot) => {
          const active = filterSlot === slot;
          const label = slot === 'all' ? 'Semua' : MEAL_SLOT_META[slot].label;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => setFilterSlot(slot)}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition active:scale-95 ${
                active
                  ? 'bg-[#5C5EDD] text-white shadow-xs'
                  : isNight
                    ? 'bg-white/8 text-white/70'
                    : 'bg-white text-[#586079]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Food Catalog List */}
      <div className="space-y-2">
        {filtered.map((food) => (
          <div
            key={food.id}
            className={`flex items-center justify-between gap-2 rounded-[20px] border p-3 ${cardBg}`}
          >
            <div className="min-w-0">
              <div className="truncate text-[12.5px] font-bold">{food.name}</div>
              <div className={`mt-0.5 text-[10.5px] ${subText}`}>
                <strong className="text-[#5C5EDD]">{food.kcal} kcal</strong> • C{' '}
                {food.carbsG}g • P {food.proteinG}g • F {food.fatG}g
              </div>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onQuickAddFood(food, food.category)}
              aria-label={`Tambah ${food.name}`}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#738AE6] to-[#5C5EDD] text-white shadow-xs"
            >
              <Plus className="h-4 w-4 stroke-[2.6]" />
            </motion.button>
          </div>
        ))}
      </div>
    </div>
  );
}
