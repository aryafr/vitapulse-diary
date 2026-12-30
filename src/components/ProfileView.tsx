import { Flame, Minus, Plus, RotateCcw, Scale, Target } from 'lucide-react';
import { DIET_PROGRAMS } from '../data/nutrition';
import type { DiaryDatabase, ThemeMode } from '../types/diary';

interface ProfileViewProps {
  db: DiaryDatabase;
  theme: ThemeMode;
  onUpdateWeight: (weightKg: number, targetKg?: number) => void;
  onSelectProgram: (programId: string) => void;
  onResetDemo: () => void;
}

export function ProfileView({
  db,
  theme,
  onUpdateWeight,
  onSelectProgram,
  onResetDemo,
}: ProfileViewProps) {
  const isNight = theme === 'night';
  const { body } = db;
  const bmi = Number((body.weightKg / Math.pow(body.heightCm / 100, 2)).toFixed(1));
  const bmiLabel =
    bmi < 18.5
      ? 'Kurus'
      : bmi < 25
        ? 'Ideal & Sehat'
        : bmi < 30
          ? 'Berlebih'
          : 'Obesitas';

  const minKg = Math.min(...body.historyKg.map((h) => h.kg)) - 1;
  const maxKg = Math.max(...body.historyKg.map((h) => h.kg)) + 1;

  const cardBg = isNight
    ? 'bg-[#171D34] border-white/8 text-white'
    : 'bg-white border-white text-[#1E243B] shadow-[0_12px_32px_rgba(92,94,221,0.08)]';
  const subText = isNight ? 'text-white/55' : 'text-[#8C94AA]';

  return (
    <div className="space-y-4 pb-28">
      <div className="flex items-center justify-between pt-1">
        <div>
          <h1 className="font-display text-[23px] font-bold tracking-tight">
            Profil &amp; Tubuh
          </h1>
          <p className={`text-[11.5px] ${subText}`}>
            {db.userName} • Streak {db.streakDays} hari berturut-turut
          </p>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FA7D82] to-[#FFB295] px-3 py-1 text-[11px] font-extrabold text-white shadow-xs">
          <Flame className="h-3.5 w-3.5" />
          {db.streakDays}d
        </span>
      </div>

      {/* Body Measurement & Interactive Weight Adjuster */}
      <div className={`card-sculpted border p-4 ${cardBg}`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[12px] font-bold text-[#5C5EDD]">
            <Scale className="h-4 w-4" />
            Berat Badan &amp; BMI
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600">
            BMI {bmi} • {bmiLabel}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            <div className="font-display text-[28px] leading-none font-bold">
              {body.weightKg}{' '}
              <span className={`text-[13px] font-semibold ${subText}`}>kg</span>
            </div>
            <div className={`mt-1 text-[10.5px] ${subText}`}>
              Tinggi {body.heightCm} cm • Target {body.targetWeightKg} kg
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateWeight(body.weightKg - 0.2)}
              aria-label="Kurangi berat 0.2 kg"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition active:scale-90 ${
                isNight ? 'bg-white/10 text-white' : 'bg-[#EEF1F8] text-[#3945B8]'
              }`}
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onUpdateWeight(body.weightKg + 0.2)}
              aria-label="Tambah berat 0.2 kg"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#5C5EDD] text-white transition active:scale-90"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mini Weight Trend Bars */}
        <div className="mt-4 flex h-16 items-end justify-between gap-2">
          {body.historyKg.map((pt, idx) => {
            const pct = Math.max(
              22,
              Math.round(((pt.kg - minKg) / Math.max(1, maxKg - minKg)) * 100)
            );
            const isLast = idx === body.historyKg.length - 1;
            return (
              <div key={pt.label} className="flex flex-1 flex-col items-center">
                <span className={`mb-1 text-[9px] font-bold ${isLast ? 'text-[#5C5EDD]' : subText}`}>
                  {pt.kg}
                </span>
                <div
                  style={{
                    height: `${Math.round(pct * 0.42)}px`,
                    background: isLast
                      ? 'linear-gradient(180deg, #8FA1F8, #5C5EDD)'
                      : isNight
                        ? 'rgba(255,255,255,0.16)'
                        : '#E3E8F6',
                  }}
                  className="w-full rounded-t-lg transition-all"
                />
                <span className={`mt-1 text-[9px] font-semibold ${subText}`}>
                  {pt.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Diet Program Switcher */}
      <div className={`rounded-[24px] border p-4 ${cardBg}`}>
        <div className="mb-2.5 flex items-center gap-1.5 text-[12.5px] font-bold">
          <Target className="h-4 w-4 text-[#FA7D82]" />
          Pilih Program Diet Aktif
        </div>
        <div className="space-y-2">
          {DIET_PROGRAMS.map((p) => {
            const active = p.id === db.activeProgramId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProgram(p.id)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition ${
                  active
                    ? 'border-[#5C5EDD] bg-[#5C5EDD]/10'
                    : isNight
                      ? 'border-white/8 bg-white/4 hover:border-white/20'
                      : 'border-black/6 bg-[#F6F8FC] hover:border-black/15'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[12px] font-bold">{p.name}</div>
                  <div className={`truncate text-[10px] ${subText}`}>
                    {p.subtitle}
                  </div>
                </div>
                <span className="ml-2 shrink-0 rounded-full bg-[#5C5EDD] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  {p.dailyKcalGoal} kcal
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onResetDemo}
        className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border py-2.5 text-[11.5px] font-bold transition ${
          isNight
            ? 'border-white/12 bg-white/6 text-white/75 hover:bg-white/12'
            : 'border-black/8 bg-white text-[#586079] hover:bg-black/4'
        }`}
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset Data Simulasi Diary
      </button>
    </div>
  );
}
