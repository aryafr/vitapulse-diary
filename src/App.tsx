import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Columns2,
  Droplets,
  Flame,
  LayoutGrid,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { AiFoodScanModal } from './components/AiFoodScanModal';
import { AnimatedNumber } from './components/AnimatedNumber';
import { BottomNavBar } from './components/BottomNavBar';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { DiaryView } from './components/DiaryView';
import { MealPickerModal } from './components/MealPickerModal';
import { NutritionView } from './components/NutritionView';
import { ProfileView } from './components/ProfileView';
import { QuickLogModal } from './components/QuickLogModal';
import { SculptedMealCard } from './components/SculptedMealCard';
import { WorkoutView } from './components/WorkoutView';
import {
  DIET_PROGRAMS,
  MEAL_SLOT_ORDER,
  getDateIsoOffset,
} from './data/nutrition';
import {
  addMealToDay,
  addWorkoutToDay,
  adjustWaterIntake,
  computeDayTotals,
  getActiveProgram,
  getDayRecord,
  loadDiaryDb,
  removeMealFromDay,
  removeWorkoutFromDay,
  resetDiaryDb,
  switchDietProgram,
  updateBodyWeight,
} from './lib/diaryStore';
import type {
  DiaryDatabase,
  FoodCatalogItem,
  MealSlotId,
  NavTabId,
  ShowcaseMode,
  ThemeMode,
  WorkoutCatalogItem,
} from './types/diary';

export function App() {
  const [db, setDb] = useState<DiaryDatabase>(() => loadDiaryDb());
  const [dateOffset, setDateOffset] = useState(0);
  const [activeTab, setActiveTab] = useState<NavTabId>('diary');
  const [theme, setTheme] = useState<ThemeMode>('day');
  const [showcaseMode, setShowcaseMode] = useState<ShowcaseMode>('showcase');
  const [activeMealSlot, setActiveMealSlot] = useState<MealSlotId | null>(null);
  const [quickLogOpen, setQuickLogOpen] = useState(false);
  const [aiScanOpen, setAiScanOpen] = useState(false);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const [waterBurstKey, setWaterBurstKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const isNight = theme === 'night';

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isNight ? '#0F1426' : '#F5F7FC');
    }
  }, [isNight]);
  const selectedDateIso = useMemo(() => getDateIsoOffset(dateOffset), [dateOffset]);
  const activeDay = useMemo(
    () => getDayRecord(db, selectedDateIso),
    [db, selectedDateIso]
  );
  const activeProgram = useMemo(() => getActiveProgram(db), [db]);
  const totals = useMemo(
    () => computeDayTotals(activeDay, activeProgram),
    [activeDay, activeProgram]
  );

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  }

  function handleAddFood(food: FoodCatalogItem, slot: MealSlotId) {
    setDb((prev) => addMealToDay(prev, selectedDateIso, food, slot));
    showToast(`+${food.kcal} kcal (${food.shortName}) dicatat!`);
  }

  function handleRemoveFood(entryId: string) {
    setDb((prev) => removeMealFromDay(prev, selectedDateIso, entryId));
    showToast('Menu dihapus dari diary hari ini');
  }

  function handleAddWorkout(workout: WorkoutCatalogItem) {
    setDb((prev) => addWorkoutToDay(prev, selectedDateIso, workout));
    showToast(`🔥 -${workout.kcalBurned} kcal (${workout.name}) tercatat!`);
  }

  function handleRemoveWorkout(id: string) {
    setDb((prev) => removeWorkoutFromDay(prev, selectedDateIso, id));
    showToast('Sesi olahraga dihapus');
  }

  function handleAdjustWater(deltaMl: number) {
    const nextWater = Math.max(0, Math.min(5000, activeDay.waterMl + deltaMl));
    setDb((prev) => adjustWaterIntake(prev, selectedDateIso, deltaMl));
    if (deltaMl > 0) {
      setWaterBurstKey((k) => k + 1);
      if (
        activeDay.waterMl < activeProgram.waterGoalMl &&
        nextWater >= activeProgram.waterGoalMl
      ) {
        showToast('🎉 Target hidrasi harian 100% tercapai!');
      } else {
        showToast(`💧 +${deltaMl} ml air minum tercatat!`);
      }
    }
  }

  function handleCycleProgram() {
    const idx = DIET_PROGRAMS.findIndex((p) => p.id === db.activeProgramId);
    const next = DIET_PROGRAMS[(idx + 1) % DIET_PROGRAMS.length];
    setDb((prev) => switchDietProgram(prev, next.id));
    showToast(`Program aktif: ${next.name} (${next.dailyKcalGoal} kcal)`);
  }

  function handleSelectProgram(programId: string) {
    const found = DIET_PROGRAMS.find((p) => p.id === programId);
    setDb((prev) => switchDietProgram(prev, programId));
    if (found) showToast(`Target diperbarui: ${found.name}`);
  }

  function handleUpdateWeight(weightKg: number, targetKg?: number) {
    setDb((prev) => updateBodyWeight(prev, weightKg, targetKg));
  }

  function handleReset() {
    setDb(resetDiaryDb());
    setDateOffset(0);
    showToast('Data simulasi VitaPulse dikembalikan ke awal');
  }

  return (
    <div
      className={`relative flex h-[100dvh] w-full flex-col overflow-x-clip overflow-y-hidden transition-colors duration-300 lg:block lg:h-auto lg:min-h-screen lg:overflow-x-clip lg:overflow-y-visible ${
        isNight ? 'vita-backdrop-night text-white' : 'vita-backdrop-day text-[#1E243B]'
      }`}
    >
      {/* Floating Pastel Geometric Orbs & Hollow Rings (echoing reference studio vibe) */}
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'linear-gradient(135deg, #FFB295, #FE95B6)',
        }}
        className="pointer-events-none fixed top-14 right-[10%] hidden h-14 w-14 rounded-full opacity-75 blur-[0.5px] lg:block"
      />
      <motion.div
        animate={{ y: [6, -6, 6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed top-[32%] left-[4%] hidden h-16 w-16 rounded-full border-[5px] border-[#8FA1F8]/40 lg:block"
      />
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed right-[14%] bottom-16 hidden h-12 w-12 rounded-full border-[5px] border-[#738AE6]/45 lg:block"
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'linear-gradient(135deg, #FE95B6, #FF5287)' }}
        className="pointer-events-none fixed top-[15%] right-[24%] hidden h-6 w-6 rounded-full opacity-60 lg:block"
      />

      {/* Desktop Top Floating Control Bar */}
      <header className="relative z-30 mx-auto hidden max-w-[1160px] items-center justify-between px-6 pt-6 pb-2 lg:flex">
        <div className="flex items-center gap-2.5">
          <div
            style={{
              background: 'linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)',
            }}
            className="flex h-9 w-9 items-center justify-center rounded-xl font-display text-[17px] font-bold text-white shadow-md"
          >
            V.
          </div>
          <div>
            <div className="font-display text-[18px] leading-none font-bold">
              VitaPulse<span className="text-[#FF5287]">.</span>
            </div>
            <div
              className={`text-[10.5px] font-semibold ${
                isNight ? 'text-white/55' : 'text-[#8C94AA]'
              }`}
            >
              3D Clay Nutrition &amp; Fitness Diary
            </div>
          </div>
        </div>

        {/* Center Mode Switcher */}
        <div
          className={`flex items-center gap-1 rounded-full border p-1 shadow-xs backdrop-blur-md ${
            isNight
              ? 'border-white/10 bg-[#171D34]/80'
              : 'border-white bg-white/85'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowcaseMode('showcase')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition ${
              showcaseMode === 'showcase'
                ? 'bg-[#5C5EDD] text-white shadow-xs'
                : isNight
                  ? 'text-white/70 hover:text-white'
                  : 'text-[#6A738D] hover:text-[#1E243B]'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            Studio Showcase
          </button>
          <button
            type="button"
            onClick={() => setShowcaseMode('mobile')}
            className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold transition ${
              showcaseMode === 'mobile'
                ? 'bg-[#5C5EDD] text-white shadow-xs'
                : isNight
                  ? 'text-white/70 hover:text-white'
                  : 'text-[#6A738D] hover:text-[#1E243B]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Mode Fokus
          </button>
        </div>

        {/* Right Theme + Info */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'day' ? 'night' : 'day'))}
            className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[11.5px] font-bold shadow-xs transition ${
              isNight
                ? 'border-white/12 bg-[#171D34] text-[#A5B4FC] hover:bg-white/12'
                : 'border-white bg-white/90 text-[#3945B8] hover:bg-white'
            }`}
          >
            {isNight ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{isNight ? 'Day Pastel' : 'Midnight'}</span>
          </button>
          <button
            type="button"
            onClick={() => setCaseStudyOpen(true)}
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#1E243B] px-4 text-[11.5px] font-bold text-white shadow-sm transition hover:bg-[#2B3352]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFB295]" />
            <span>Info &amp; Kontak</span>
          </button>
        </div>
      </header>

      {/* Mobile Top Floating Controls (LokaRasa-style, outside glass card) */}
      <div className="pt-safe relative z-30 mx-auto flex w-full max-w-[410px] shrink-0 items-center justify-between px-4 pb-2.5 lg:hidden">
        <div className="flex items-center gap-2">
          <div
            style={{
              background: 'linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)',
            }}
            className="flex h-8 w-8 items-center justify-center rounded-[10px] font-display text-[15px] font-bold text-white shadow-sm"
          >
            V.
          </div>
          <div className="font-display text-[17px] leading-none font-bold tracking-tight">
            VitaPulse<span className="text-[#FF5287]">.</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme((t) => (t === 'day' ? 'night' : 'day'))}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xl transition active:scale-95 ${
              isNight
                ? 'border-white/15 bg-white/10 text-[#A5B4FC]'
                : 'border-white/80 bg-white/75 text-[#3945B8] shadow-xs'
            }`}
            aria-label="Ganti tema"
          >
            {isNight ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setCaseStudyOpen(true)}
            className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[11px] font-bold backdrop-blur-xl transition active:scale-95 ${
              isNight
                ? 'border-white/15 bg-white/10 text-white'
                : 'border-white/80 bg-white/80 text-[#1E243B] shadow-xs'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#5C5EDD]" />
            <span>Info • Arya</span>
          </button>
        </div>
      </div>

      {/* Main Content Stage */}
      <main
        className={`relative z-10 mx-auto flex min-h-0 w-full max-w-[1160px] flex-1 items-center justify-center px-3 pt-1 pb-5 lg:h-auto lg:flex-none lg:px-8 lg:pt-8 lg:pb-14 ${
          showcaseMode === 'showcase' ? 'lg:gap-14' : ''
        }`}
      >
        {/* Frameless LokaRasa-Style Frosted Glass App Canvas (overflow-visible for flying/overlapping elements) */}
        <div
          className={`relative mt-2 flex h-full w-full max-w-[396px] flex-col overflow-visible rounded-[32px] transition-colors lg:mt-0 lg:h-[744px] lg:w-[378px] lg:max-w-[378px] lg:shrink-0 lg:rounded-[38px] ${
            isNight ? 'vita-glass-night' : 'vita-glass-day'
          }`}
        >
          {/* Break-Out Floating Chip #1: Top-Left Protruding Streak & Burn Pill */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setActiveTab('workout')}
            aria-label="Lihat aktivitas dan kalori terbakar"
            className={`absolute -top-4 left-4 z-30 flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold shadow-md backdrop-blur-xl lg:-top-4 lg:left-6 ${
              isNight
                ? 'border-white/15 bg-[#1B2240]/92 text-white'
                : 'border-white/95 bg-white/95 text-[#1E243B]'
            }`}
          >
            <span
              style={{
                background: 'linear-gradient(135deg, #FE95B6, #FF5287)',
              }}
              className="flex h-5 w-5 items-center justify-center rounded-full text-white"
            >
              <Flame className="h-3 w-3" />
            </span>
            <span className="tabular-nums text-[#FF5287]">-{totals.burnedKcal} kcal</span>
            <span className={isNight ? 'text-white/35' : 'text-black/20'}>•</span>
            <span className={isNight ? 'text-white/80' : 'text-[#4B536E]'}>
              {db.streakDays}d 🔥
            </span>
          </motion.button>

          {/* Break-Out Floating Button #2: Top-Right Protruding Quick-Hydration Pill */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleAdjustWater(250)}
            aria-label="Tambah cepat 250 ml air minum"
            style={{
              background: 'linear-gradient(135deg, #60A5FA 0%, #5C5EDD 100%)',
              boxShadow: '0 14px 28px -6px rgba(92, 94, 221, 0.48)',
            }}
            className="absolute -top-4 -right-2 z-30 flex cursor-pointer items-center gap-1.5 rounded-2xl border border-white/40 px-3 py-1.5 text-white lg:-top-5 lg:-right-5 lg:px-3.5 lg:py-2"
          >
            {waterBurstKey > 0 && (
              <motion.span
                key={waterBurstKey}
                initial={{ scale: 0.85, opacity: 0.85 }}
                animate={{ scale: 1.45, opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#93C5FD]"
              />
            )}
            <Droplets className="h-4 w-4 shrink-0 fill-white/25" />
            <div className="text-left leading-none">
              <div className="font-display tabular-nums text-[11.5px] font-extrabold">
                +250ml
              </div>
              <div className="mt-0.5 text-[9px] font-semibold text-white/85">
                <AnimatedNumber value={activeDay.waterMl} /> ml
              </div>
            </div>
          </motion.button>

          {/* Inner Scrollable App Viewport (clipped cleanly to card radius while outer shell stays overflow-visible) */}
          <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain rounded-[32px] px-4 pt-6 sm:px-5 lg:rounded-[38px] lg:pt-7">
            <AnimatePresence mode="wait">
              {activeTab === 'diary' && (
                <motion.div
                  key="tab-diary"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <DiaryView
                    day={activeDay}
                    daysByDate={db.days}
                    dateOffset={dateOffset}
                    program={activeProgram}
                    body={db.body}
                    theme={theme}
                    onShiftDate={(d) => setDateOffset((prev) => prev + d)}
                    onSelectDateOffset={setDateOffset}
                    onSelectMealSlot={(slot) => setActiveMealSlot(slot)}
                    onCycleProgram={handleCycleProgram}
                    onAdjustWater={handleAdjustWater}
                    onOpenBodyTab={() => setActiveTab('profile')}
                    onOpenNutritionTab={() => setActiveTab('nutrition')}
                  />
                </motion.div>
              )}

              {activeTab === 'workout' && (
                <motion.div
                  key="tab-workout"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <WorkoutView
                    day={activeDay}
                    theme={theme}
                    onAddWorkout={handleAddWorkout}
                    onRemoveWorkout={handleRemoveWorkout}
                  />
                </motion.div>
              )}

              {activeTab === 'nutrition' && (
                <motion.div
                  key="tab-nutrition"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <NutritionView
                    kcalLeft={totals.kcalLeft}
                    theme={theme}
                    onQuickAddFood={handleAddFood}
                  />
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  key="tab-profile"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <ProfileView
                    db={db}
                    theme={theme}
                    onUpdateWeight={handleUpdateWeight}
                    onSelectProgram={handleSelectProgram}
                    onResetDemo={handleReset}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Floating Curved Bottom Nav + Raised Center "+" FAB */}
          <BottomNavBar
            activeTab={activeTab}
            theme={theme}
            onSelectTab={setActiveTab}
            onOpenQuickLog={() => setQuickLogOpen(true)}
          />
        </div>

        {/* Right Desktop Live Companion Showcase (Echoing the Reference's Zoomed Sculpted 3D Clay Cards!) */}
        {showcaseMode === 'showcase' && (
          <motion.section
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="hidden max-w-[660px] flex-1 flex-col justify-center lg:flex"
          >
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-[#5C5EDD]/12 px-3.5 py-1.5 text-[11.5px] font-bold text-[#5C5EDD]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive 3D Clay Cards • Klik Kartu untuk Update Cincin Kalori Live
            </div>

            <h2 className="font-display mt-3.5 text-[38px] leading-[1.08] font-extrabold tracking-tight">
              Catat Nutrisi &amp; Kalori{' '}
              <span className="bg-gradient-to-r from-[#5C5EDD] via-[#FA7D82] to-[#FF5287] bg-clip-text text-transparent">
                Semudah Satu Ketukan.
              </span>
            </h2>
            <p
              className={`mt-2.5 max-w-[540px] text-[14px] leading-relaxed ${
                isNight ? 'text-white/65' : 'text-[#6A738D]'
              }`}
            >
              Seluruh kartu 3D di bawah ini tersinkronisasi 100% dengan ponsel di sebelah
              kiri. Coba klik <strong>Camilan (+)</strong> atau <strong>Makan Malam</strong>{' '}
              untuk melihat cincin kalori &amp; makro bergerak seketika.
            </p>

            {/* Oversized Zoomed Sculpted Meal Cards Row (All 4 fit cleanly side-by-side) */}
            <div className="no-scrollbar mt-4 flex gap-3.5 overflow-x-auto px-1 pt-4 pb-6">
              {MEAL_SLOT_ORDER.map((slot) => (
                <SculptedMealCard
                  key={`showcase-${slot}`}
                  slot={slot}
                  entries={activeDay.meals.filter((m) => m.slot === slot)}
                  size="showcase"
                  onClick={() => setActiveMealSlot(slot)}
                />
              ))}
            </div>

            {/* Live Sync Status Strip */}
            <div
              className={`mt-2 flex items-center justify-between gap-3 rounded-[22px] border px-4 py-3.5 backdrop-blur-md ${
                isNight
                  ? 'border-white/10 bg-[#171D34]/75'
                  : 'border-white bg-white/80 shadow-[0_12px_32px_rgba(92,94,221,0.08)]'
              }`}
            >
              <div className="flex items-center gap-4 text-[12px]">
                <div>
                  <div className={isNight ? 'text-white/50' : 'text-[#8C94AA]'}>
                    Program Aktif
                  </div>
                  <div className="font-display font-bold">{activeProgram.name}</div>
                </div>
                <div className="h-7 w-px bg-current/12" />
                <div>
                  <div className={isNight ? 'text-white/50' : 'text-[#8C94AA]'}>
                    Sisa Kuota
                  </div>
                  <div className="font-display font-bold text-[#5C5EDD]">
                    <AnimatedNumber value={totals.kcalLeft} /> kcal
                  </div>
                </div>
                <div className="h-7 w-px bg-current/12" />
                <div>
                  <div className={isNight ? 'text-white/50' : 'text-[#8C94AA]'}>
                    Hidrasi
                  </div>
                  <div className="font-display font-bold text-[#3B82F6]">
                    <AnimatedNumber value={activeDay.waterMl} /> ml
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAiScanOpen(true)}
                  style={{
                    background:
                      'linear-gradient(135deg, #FE95B6 0%, #FF5287 100%)',
                  }}
                  className="flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[11.5px] font-bold text-white shadow-sm transition hover:opacity-92 active:scale-95"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Scan AI
                </button>
                <button
                  type="button"
                  onClick={() => setQuickLogOpen(true)}
                  style={{
                    background: 'linear-gradient(135deg, #738AE6, #5C5EDD)',
                  }}
                  className="cursor-pointer rounded-full px-3.5 py-2 text-[11.5px] font-bold text-white shadow-sm transition hover:opacity-92 active:scale-95"
                >
                  + Quick Log
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </main>

      {/* Modals & Drawers */}
      <MealPickerModal
        slot={activeMealSlot}
        loggedEntries={activeDay.meals}
        theme={theme}
        onClose={() => setActiveMealSlot(null)}
        onAddFood={handleAddFood}
        onRemoveEntry={handleRemoveFood}
      />

      <QuickLogModal
        open={quickLogOpen}
        theme={theme}
        onClose={() => setQuickLogOpen(false)}
        onOpenAiScan={() => setAiScanOpen(true)}
        onPickMealSlot={(slot) => setActiveMealSlot(slot)}
        onQuickWater={() => handleAdjustWater(250)}
        onQuickWorkout={handleAddWorkout}
      />

      <AiFoodScanModal
        open={aiScanOpen}
        theme={theme}
        onClose={() => setAiScanOpen(false)}
        onSaveScannedFood={handleAddFood}
      />

      <CaseStudyDrawer
        open={caseStudyOpen}
        theme={theme}
        onClose={() => setCaseStudyOpen(false)}
      />

      {/* Toast Feedback (top-right on desktop below header so it never overlaps Studio Showcase strip) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            className="fixed bottom-24 left-1/2 z-50 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-2 rounded-full bg-[#1E243B] px-4 py-2.5 text-[12px] font-bold text-white shadow-xl lg:top-20 lg:right-6 lg:bottom-auto lg:left-auto lg:translate-x-0"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A5B4FC]" />
            <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
