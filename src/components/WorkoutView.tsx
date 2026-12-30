import { motion } from 'framer-motion';
import {
  Activity,
  Dumbbell,
  Flame,
  Footprints,
  Plus,
  Trash2,
  Zap,
} from 'lucide-react';
import { WORKOUT_CATALOG } from '../data/nutrition';
import type {
  DayDiaryRecord,
  ThemeMode,
  WorkoutCatalogItem,
} from '../types/diary';

interface WorkoutViewProps {
  day: DayDiaryRecord;
  theme: ThemeMode;
  onAddWorkout: (workout: WorkoutCatalogItem) => void;
  onRemoveWorkout: (id: string) => void;
}

export function WorkoutView({
  day,
  theme,
  onAddWorkout,
  onRemoveWorkout,
}: WorkoutViewProps) {
  const isNight = theme === 'night';
  const totalBurned = day.workouts.reduce((s, w) => s + w.kcalBurned, 0);
  const totalMin = day.workouts.reduce((s, w) => s + w.durationMin, 0);
  const stepPct = Math.min(100, Math.round((day.steps / 10000) * 100));

  const cardBg = isNight
    ? 'bg-[#171D34] border-white/8 text-white'
    : 'bg-white border-white text-[#1E243B] shadow-[0_12px_32px_rgba(92,94,221,0.08)]';
  const subText = isNight ? 'text-white/55' : 'text-[#8C94AA]';

  return (
    <div className="space-y-4 pb-28">
      <div className="pt-1">
        <h1 className="font-display text-[23px] font-bold tracking-tight">
          Aktivitas &amp; Burn
        </h1>
        <p className={`text-[11.5px] ${subText}`}>
          Catat olahraga — otomatis menambah batas kalori harian Anda
        </p>
      </div>

      {/* Burned Summary Sculpted Card */}
      <div
        style={{
          background: 'linear-gradient(145deg, #FE95B6 0%, #FF5287 100%)',
          boxShadow: '0 16px 32px rgba(255, 82, 135, 0.28)',
        }}
        className="card-sculpted p-4 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white/85">
              <Flame className="h-3.5 w-3.5" />
              Total Terbakar Hari Ini
            </div>
            <div className="font-display mt-1 text-[30px] leading-none font-bold">
              {totalBurned}{' '}
              <span className="text-[14px] font-semibold text-white/85">kcal</span>
            </div>
          </div>
          <div className="rounded-2xl bg-white/18 px-3 py-2 text-right backdrop-blur-xs">
            <div className="text-[10px] text-white/80">Durasi Aktif</div>
            <div className="font-display text-[17px] font-bold">{totalMin} mnt</div>
          </div>
        </div>

        {/* Step Counter Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="flex items-center gap-1">
              <Footprints className="h-3.5 w-3.5" />
              {day.steps.toLocaleString('id-ID')} / 10.000 langkah
            </span>
            <span>{stepPct}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/25">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${stepPct}%` }}
              className="h-full rounded-full bg-white"
            />
          </div>
        </div>
      </div>

      {/* Logged Workouts Today */}
      {day.workouts.length > 0 && (
        <div className={`rounded-[22px] border p-3.5 ${cardBg}`}>
          <div className="mb-2 flex items-center gap-1.5 text-[12px] font-bold">
            <Activity className="h-3.5 w-3.5 text-[#FF5287]" />
            Tercatat Hari Ini ({day.workouts.length})
          </div>
          <div className="space-y-2">
            {day.workouts.map((w) => (
              <div
                key={w.id}
                className={`flex items-center justify-between rounded-xl px-3 py-2 ${
                  isNight ? 'bg-white/6' : 'bg-[#F5F7FC]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-[12px] font-bold">{w.name}</div>
                  <div className={`text-[10px] ${subText}`}>
                    {w.durationMin} mnt • -{w.kcalBurned} kcal • {w.time}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveWorkout(w.id)}
                  aria-label="Hapus sesi olahraga"
                  className="ml-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-rose-500/10 text-rose-500 transition active:scale-90"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Log Workout Catalog */}
      <div>
        <div className="mb-2 flex items-center gap-1.5 text-[13px] font-bold">
          <Dumbbell className="h-4 w-4 text-[#5C5EDD]" />
          Tambah Sesi Olahraga
        </div>
        <div className="space-y-2">
          {WORKOUT_CATALOG.map((w) => (
            <div
              key={w.id}
              className={`flex items-center justify-between rounded-[20px] border p-3 ${cardBg}`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[12.5px] font-bold">{w.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${
                      w.intensity === 'Tinggi'
                        ? 'bg-rose-500/15 text-rose-500'
                        : w.intensity === 'Sedang'
                          ? 'bg-indigo-500/15 text-indigo-500'
                          : 'bg-emerald-500/15 text-emerald-600'
                    }`}
                  >
                    {w.intensity}
                  </span>
                </div>
                <div className={`mt-0.5 flex items-center gap-1 text-[10.5px] ${subText}`}>
                  <Zap className="h-3 w-3 text-[#FF5287]" />
                  {w.durationMin} menit • bakar{' '}
                  <strong className="text-[#FF5287]">{w.kcalBurned} kcal</strong>
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => onAddWorkout(w)}
                aria-label={`Tambah ${w.name}`}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#FE95B6] to-[#FF5287] text-white shadow-sm"
              >
                <Plus className="h-4 w-4 stroke-[2.6]" />
              </motion.button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
