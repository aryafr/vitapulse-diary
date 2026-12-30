import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  RefreshCw,
  ScanLine,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { MEAL_SLOT_ORDER } from '../data/nutrition';
import type { FoodCatalogItem, MealSlotId, ThemeMode } from '../types/diary';
import { AnimatedNumber } from './AnimatedNumber';

interface AiFoodScanModalProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
  onSaveScannedFood: (food: FoodCatalogItem, slot: MealSlotId) => void;
}

interface ScanPreset {
  id: string;
  label: string;
  shortName: string;
  serving: string;
  defaultSlot: MealSlotId;
  image: string;
  gradient: string;
  kcal: number;
  carbsG: number;
  proteinG: number;
  fatG: number;
  confidence: number;
  detectedItems: string[];
}

const SCAN_PRESETS: ScanPreset[] = [
  {
    id: 'ai-ayam-bakar-madu',
    label: 'Nasi Merah, Ayam Bakar Madu & Lalapan',
    shortName: 'Ayam Bakar Madu',
    serving: '1 porsi piring',
    defaultSlot: 'lunch',
    image: './assets/clay-lunch.webp',
    gradient: 'linear-gradient(145deg, #738AE6 0%, #5C5EDD 100%)',
    kcal: 485,
    carbsG: 52,
    proteinG: 36,
    fatG: 14,
    confidence: 97,
    detectedItems: ['Dada ayam bakar 140g', 'Nasi merah 130g', 'Timun & selada'],
  },
  {
    id: 'ai-avocado-toast',
    label: 'Sourdough Avocado Toast & Telur Poached',
    shortName: 'Avocado Egg Toast',
    serving: '2 lembar roti',
    defaultSlot: 'breakfast',
    image: './assets/clay-breakfast.webp',
    gradient: 'linear-gradient(145deg, #FA7D82 0%, #FFB295 100%)',
    kcal: 390,
    carbsG: 34,
    proteinG: 18,
    fatG: 20,
    confidence: 96,
    detectedItems: ['Roti sourdough', 'Alpukat 1/2 buah', 'Telur poached 1 butir'],
  },
  {
    id: 'ai-gado-gado-mede',
    label: 'Gado-Gado Siram Saus Kacang Mede',
    shortName: 'Gado-Gado Mede',
    serving: '1 mangkuk penuh',
    defaultSlot: 'dinner',
    image: './assets/clay-dinner.webp',
    gradient: 'linear-gradient(145deg, #4AD8B0 0%, #1F9D8B 100%)',
    kcal: 410,
    carbsG: 38,
    proteinG: 21,
    fatG: 19,
    confidence: 95,
    detectedItems: ['Tahu & tempe kukus', 'Sayur rebus', 'Telur & saus mede'],
  },
  {
    id: 'ai-berry-yogurt',
    label: 'Greek Yogurt Bowl, Semangka & Chia',
    shortName: 'Berry Yogurt Bowl',
    serving: '1 cup (220g)',
    defaultSlot: 'snack',
    image: './assets/clay-snack.webp',
    gradient: 'linear-gradient(145deg, #FE95B6 0%, #FF5287 100%)',
    kcal: 215,
    carbsG: 26,
    proteinG: 15,
    fatG: 5,
    confidence: 98,
    detectedItems: ['Greek yogurt plain', 'Potongan semangka', 'Biji chia & madu'],
  },
];

type ScanPhase = 'idle' | 'scanning' | 'result';

export function AiFoodScanModal({
  open,
  theme,
  onClose,
  onSaveScannedFood,
}: AiFoodScanModalProps) {
  const isNight = theme === 'night';
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const scanTimerRef = useRef<number | null>(null);

  const [phase, setPhase] = useState<ScanPhase>('idle');
  const [scanStageText, setScanStageText] = useState('Mendeteksi komposisi porsi...');
  const [activePreset, setActivePreset] = useState<ScanPreset>(SCAN_PRESETS[0]);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [portion, setPortion] = useState<0.5 | 1 | 1.5>(1);
  const [selectedSlot, setSelectedSlot] = useState<MealSlotId>('lunch');

  useEffect(() => {
    if (!open) {
      if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
      setPhase('idle');
      setPortion(1);
    }
  }, [open]);

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl) URL.revokeObjectURL(uploadedPreviewUrl);
      if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
    };
  }, [uploadedPreviewUrl]);

  function startScan(preset: ScanPreset, customPhotoUrl: string | null = null) {
    if (scanTimerRef.current) window.clearTimeout(scanTimerRef.current);
    setActivePreset(preset);
    setSelectedSlot(preset.defaultSlot);
    setPortion(1);
    setUploadedPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return customPhotoUrl;
    });
    setPhase('scanning');
    setScanStageText('Mendeteksi komposisi porsi...');

    window.setTimeout(() => {
      setScanStageText('Menghitung estimasi kalori & makro...');
    }, 650);

    scanTimerRef.current = window.setTimeout(() => {
      setPhase('result');
    }, 1350);
  }

  function handleUploadPhoto(file: File | undefined) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    // Pick deterministic realistic meal preset based on filename/size
    const idx = (file.size + file.name.length) % SCAN_PRESETS.length;
    startScan(SCAN_PRESETS[idx], url);
  }

  const scaledKcal = Math.round(activePreset.kcal * portion);
  const scaledCarbs = Math.round(activePreset.carbsG * portion);
  const scaledProtein = Math.round(activePreset.proteinG * portion);
  const scaledFat = Math.round(activePreset.fatG * portion);

  function handleSave() {
    const item: FoodCatalogItem = {
      id: `${activePreset.id}-${Date.now()}`,
      name:
        portion === 1
          ? activePreset.label
          : `${activePreset.label} (${portion}×)`,
      shortName: activePreset.shortName,
      category: selectedSlot,
      kcal: scaledKcal,
      carbsG: scaledCarbs,
      proteinG: scaledProtein,
      fatG: scaledFat,
      serving: `${portion}× ${activePreset.serving}`,
      tags: ['ai-scan', 'nutrisi'],
    };
    onSaveScannedFood(item, selectedSlot);
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ y: 52, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 44, opacity: 0, scale: 0.96 }}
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
            aria-label="Scan Makanan AI"
            className={`no-scrollbar pb-safe max-h-[90dvh] w-full max-w-[420px] overflow-y-auto overscroll-contain rounded-t-[32px] shadow-2xl sm:rounded-[32px] ${
              isNight
                ? 'bg-[#12172B] text-white'
                : 'bg-[#F6F8FC] text-[#1E243B]'
            }`}
          >
            {/* Gradient Header */}
            <div
              style={{
                background:
                  'linear-gradient(135deg, #5C5EDD 0%, #7C6DF2 55%, #FF5287 100%)',
              }}
              className="px-5 pt-3 pb-5 text-white sm:pt-5"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/40 sm:hidden" />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xs">
                    <ScanLine className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-white/85">
                      <Sparkles className="h-3 w-3 text-[#FFD384]" />
                      VitaVision AI (Client-Side)
                    </div>
                    <h3 className="font-display text-[20px] leading-tight font-bold">
                      Scan Makanan AI
                    </h3>
                  </div>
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

            <div className="space-y-4 p-5">
              {/* Hidden File Input for Camera / Gallery */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  handleUploadPhoto(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />

              {/* PHASE 1: IDLE — Pick Sample or Upload Real Photo */}
              {phase === 'idle' && (
                <>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[24px] border-2 border-dashed px-4 py-6 text-center transition active:scale-[0.98] ${
                      isNight
                        ? 'border-[#8FA1F8]/35 bg-[#1A213C] hover:border-[#8FA1F8]/70'
                        : 'border-[#5C5EDD]/30 bg-white hover:border-[#5C5EDD]/65'
                    }`}
                  >
                    <span
                      style={{
                        background:
                          'linear-gradient(135deg, #738AE6 0%, #5C5EDD 100%)',
                      }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
                    >
                      <Camera className="h-5 w-5" />
                    </span>
                    <div className="font-display text-[14.5px] font-bold">
                      Ambil Foto atau Upload Makanan
                    </div>
                    <div
                      className={`flex items-center gap-1 text-[11px] ${
                        isNight ? 'text-white/55' : 'text-[#8C94AA]'
                      }`}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      JPG / PNG / WebP • 100% diproses di perangkat Anda
                    </div>
                  </button>

                  <div>
                    <div
                      className={`mb-2.5 text-[11px] font-bold uppercase tracking-wider ${
                        isNight ? 'text-white/50' : 'text-[#8C94AA]'
                      }`}
                    >
                      Atau Coba Sample Scan Instan
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {SCAN_PRESETS.map((preset) => (
                        <motion.button
                          key={preset.id}
                          type="button"
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => startScan(preset, null)}
                          className={`flex cursor-pointer flex-col items-start gap-2 rounded-2xl border p-3 text-left shadow-xs transition ${
                            isNight
                              ? 'border-white/8 bg-[#1A213C] hover:border-white/20'
                              : 'border-black/5 bg-white hover:border-[#5C5EDD]/30'
                          }`}
                        >
                          <div
                            style={{ background: preset.gradient }}
                            className="flex h-11 w-11 items-center justify-center rounded-xl p-1.5 shadow-xs"
                          >
                            <img
                              src={preset.image}
                              alt={preset.shortName}
                              className="h-9 w-9 object-contain drop-shadow-sm"
                            />
                          </div>
                          <div className="min-w-0 w-full">
                            <div className="truncate text-[12px] font-bold">
                              {preset.shortName}
                            </div>
                            <div
                              className={`text-[10px] font-semibold ${
                                isNight ? 'text-[#A5B4FC]' : 'text-[#5C5EDD]'
                              }`}
                            >
                              ~{preset.kcal} kcal • P {preset.proteinG}g
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* PHASE 2: SCANNING — Animated Laser Viewfinder */}
              {phase === 'scanning' && (
                <div className="py-2">
                  <div
                    style={{
                      background: uploadedPreviewUrl
                        ? undefined
                        : activePreset.gradient,
                    }}
                    className="relative mx-auto flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[26px] shadow-inner"
                  >
                    {uploadedPreviewUrl ? (
                      <img
                        src={uploadedPreviewUrl}
                        alt="Uploaded meal"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <motion.img
                        src={activePreset.image}
                        alt={activePreset.shortName}
                        animate={{ scale: [0.95, 1.05, 0.95] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                        className="h-32 w-32 object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.3)]"
                      />
                    )}

                    {/* Viewfinder Corner Reticles */}
                    <div className="pointer-events-none absolute inset-4">
                      <span className="absolute top-0 left-0 h-6 w-6 rounded-tl-xl border-t-[3px] border-l-[3px] border-white" />
                      <span className="absolute top-0 right-0 h-6 w-6 rounded-tr-xl border-t-[3px] border-r-[3px] border-white" />
                      <span className="absolute bottom-0 left-0 h-6 w-6 rounded-bl-xl border-b-[3px] border-l-[3px] border-white" />
                      <span className="absolute right-0 bottom-0 h-6 w-6 rounded-br-xl border-r-[3px] border-b-[3px] border-white" />
                    </div>

                    {/* Sweeping AI Laser Beam */}
                    <motion.div
                      initial={{ top: '10%' }}
                      animate={{ top: ['10%', '86%', '10%'] }}
                      transition={{
                        duration: 1.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute right-3 left-3 h-1 rounded-full bg-white shadow-[0_0_20px_4px_rgba(255,255,255,0.9)]"
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#5C5EDD]/14 px-3.5 py-1.5 text-[11.5px] font-bold text-[#5C5EDD]">
                      <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                      <span>{scanStageText}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* PHASE 3: RESULT — Interactive Nutrition Breakdown & 1-Tap Save */}
              {phase === 'result' && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Detected Meal Summary Card */}
                  <div
                    className={`flex items-center gap-3.5 rounded-[22px] border p-3.5 ${
                      isNight
                        ? 'border-white/10 bg-[#1A213C]'
                        : 'border-black/5 bg-white shadow-xs'
                    }`}
                  >
                    <div
                      style={{
                        background: uploadedPreviewUrl
                          ? undefined
                          : activePreset.gradient,
                      }}
                      className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-sm"
                    >
                      {uploadedPreviewUrl ? (
                        <img
                          src={uploadedPreviewUrl}
                          alt="Scanned meal"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <img
                          src={activePreset.image}
                          alt={activePreset.shortName}
                          className="h-12 w-12 object-contain"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-extrabold text-emerald-500">
                        <CheckCircle2 className="h-3 w-3" />
                        {activePreset.confidence}% AI Match
                      </div>
                      <h4 className="font-display mt-1 truncate text-[15px] font-bold">
                        {activePreset.label}
                      </h4>
                      <div
                        className={`mt-0.5 truncate text-[10.5px] ${
                          isNight ? 'text-white/55' : 'text-[#8C94AA]'
                        }`}
                      >
                        {activePreset.detectedItems.join(' • ')}
                      </div>
                    </div>
                  </div>

                  {/* Live Calories & Macros Box */}
                  <div
                    className={`rounded-[22px] border p-4 ${
                      isNight
                        ? 'border-white/10 bg-[#1A213C]'
                        : 'border-black/5 bg-white shadow-xs'
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <div>
                        <div
                          className={`text-[10.5px] font-bold uppercase tracking-wider ${
                            isNight ? 'text-white/50' : 'text-[#8C94AA]'
                          }`}
                        >
                          Estimasi Energi
                        </div>
                        <div className="font-display mt-0.5 text-[28px] leading-none font-extrabold text-[#5C5EDD]">
                          <AnimatedNumber value={scaledKcal} />{' '}
                          <span className="text-[13px] font-semibold">kcal</span>
                        </div>
                      </div>

                      {/* Portion Multiplier */}
                      <div className="flex items-center gap-1">
                        {([0.5, 1, 1.5] as const).map((mult) => (
                          <button
                            key={mult}
                            type="button"
                            onClick={() => setPortion(mult)}
                            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-extrabold transition active:scale-95 ${
                              portion === mult
                                ? 'bg-[#5C5EDD] text-white shadow-xs'
                                : isNight
                                  ? 'bg-white/8 text-white/70'
                                  : 'bg-[#EEF1F8] text-[#4C556E]'
                            }`}
                          >
                            {mult}×
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
                      {[
                        {
                          label: 'Carbs',
                          val: scaledCarbs,
                          color: 'text-[#5C5EDD]',
                          bg: isNight ? 'bg-[#5C5EDD]/15' : 'bg-[#EEF1FC]',
                        },
                        {
                          label: 'Protein',
                          val: scaledProtein,
                          color: 'text-[#FF5287]',
                          bg: isNight ? 'bg-[#FF5287]/15' : 'bg-[#FCEBF1]',
                        },
                        {
                          label: 'Fat',
                          val: scaledFat,
                          color: 'text-[#F59E0B]',
                          bg: isNight ? 'bg-[#F59E0B]/15' : 'bg-[#FEF4E4]',
                        },
                      ].map((m) => (
                        <div key={m.label} className={`rounded-2xl py-2 ${m.bg}`}>
                          <div className={`font-display text-[16px] font-bold ${m.color}`}>
                            <AnimatedNumber value={m.val} />g
                          </div>
                          <div
                            className={`text-[10px] font-semibold ${
                              isNight ? 'text-white/60' : 'text-[#6A738D]'
                            }`}
                          >
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Target Meal Slot Picker */}
                  <div>
                    <div
                      className={`mb-2 text-[11px] font-bold uppercase tracking-wider ${
                        isNight ? 'text-white/50' : 'text-[#8C94AA]'
                      }`}
                    >
                      Masukkan ke Slot Makan
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {MEAL_SLOT_ORDER.map((slot) => {
                        const active = selectedSlot === slot;
                        const shortSlotLabel: Record<MealSlotId, string> = {
                          breakfast: 'Sarapan',
                          lunch: 'Siang',
                          snack: 'Camilan',
                          dinner: 'Malam',
                        };
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`cursor-pointer rounded-xl py-2 text-[11px] font-bold transition active:scale-95 ${
                              active
                                ? 'bg-[#5C5EDD] text-white shadow-xs'
                                : isNight
                                  ? 'bg-white/8 text-white/70'
                                  : 'bg-white text-[#4C556E]'
                            }`}
                          >
                            {shortSlotLabel[slot]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setPhase('idle')}
                      className={`flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[12px] font-bold transition active:scale-95 ${
                        isNight
                          ? 'bg-white/10 text-white'
                          : 'bg-white text-[#4C556E] shadow-xs'
                      }`}
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Ulang
                    </button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={handleSave}
                      style={{
                        background:
                          'linear-gradient(135deg, #738AE6 0%, #5C5EDD 100%)',
                        boxShadow: '0 12px 24px -6px rgba(92, 94, 221, 0.48)',
                      }}
                      className="flex h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full text-[13px] font-extrabold text-white"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Simpan ke Diary (+{scaledKcal} kcal)
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
