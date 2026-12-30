import type {
  DietProgram,
  FoodCatalogItem,
  MealSlotId,
  WorkoutCatalogItem,
} from '../types/diary';

export const DIET_PROGRAMS: DietProgram[] = [
  {
    id: 'mediterranean',
    name: 'Mediterranean Diet',
    subtitle: 'Seimbang, kaya lemak sehat & serat',
    dailyKcalGoal: 2528,
    carbsGoalG: 148,
    proteinGoalG: 112,
    fatGoalG: 66,
    waterGoalMl: 2500,
  },
  {
    id: 'nusantara-deficit',
    name: 'Defisit Kalori Nusantara',
    subtitle: 'Menu lokal sehat untuk turun berat badan',
    dailyKcalGoal: 1850,
    carbsGoalG: 175,
    proteinGoalG: 120,
    fatGoalG: 52,
    waterGoalMl: 2500,
  },
  {
    id: 'high-protein',
    name: 'High-Protein Lean Bulk',
    subtitle: 'Dukung pemulihan otot & latihan rutin',
    dailyKcalGoal: 2700,
    carbsGoalG: 260,
    proteinGoalG: 175,
    fatGoalG: 72,
    waterGoalMl: 3000,
  },
  {
    id: 'intermittent',
    name: 'Intermittent 16:8 Clean',
    subtitle: 'Jendela makan 12:00 – 20:00 terkontrol',
    dailyKcalGoal: 1950,
    carbsGoalG: 165,
    proteinGoalG: 130,
    fatGoalG: 60,
    waterGoalMl: 2750,
  },
];

export const MEAL_SLOT_META: Record<
  MealSlotId,
  {
    id: MealSlotId;
    label: string;
    recommendedKcal: number;
    gradient: string;
    shadowColor: string;
    image: string;
  }
> = {
  breakfast: {
    id: 'breakfast',
    label: 'Sarapan',
    recommendedKcal: 550,
    gradient: 'linear-gradient(155deg, #FA7D82 0%, #FFB295 100%)',
    shadowColor: 'rgba(250, 125, 130, 0.38)',
    image: './assets/clay-breakfast.webp',
  },
  lunch: {
    id: 'lunch',
    label: 'Makan Siang',
    recommendedKcal: 650,
    gradient: 'linear-gradient(155deg, #738AE6 0%, #5C5EDD 100%)',
    shadowColor: 'rgba(92, 94, 221, 0.36)',
    image: './assets/clay-lunch.webp',
  },
  snack: {
    id: 'snack',
    label: 'Camilan',
    recommendedKcal: 300,
    gradient: 'linear-gradient(155deg, #FE95B6 0%, #FF5287 100%)',
    shadowColor: 'rgba(255, 82, 135, 0.36)',
    image: './assets/clay-snack.webp',
  },
  dinner: {
    id: 'dinner',
    label: 'Makan Malam',
    recommendedKcal: 550,
    gradient: 'linear-gradient(155deg, #4AD8B0 0%, #1F9D8B 100%)',
    shadowColor: 'rgba(31, 157, 139, 0.34)',
    image: './assets/clay-dinner.webp',
  },
};

export const MEAL_SLOT_ORDER: MealSlotId[] = ['breakfast', 'lunch', 'snack', 'dinner'];

export const FOOD_CATALOG: FoodCatalogItem[] = [
  // Breakfast
  {
    id: 'bread-pb-egg',
    name: 'Roti Gandum, Telur & Selai Kacang',
    shortName: 'Roti Gandum, Telur, Selai Kacang',
    category: 'breakfast',
    kcal: 410,
    carbsG: 44,
    proteinG: 22,
    fatG: 16,
    serving: '1 porsi (2 lembar)',
    tags: ['Mediterranean', 'High Protein'],
  },
  {
    id: 'fresh-apple',
    name: 'Apel Fuji Segar & Madu',
    shortName: 'Apel Segar',
    category: 'breakfast',
    kcal: 115,
    carbsG: 28,
    proteinG: 1,
    fatG: 0,
    serving: '1 buah sedang',
    tags: ['Serat', 'Ringan'],
  },
  {
    id: 'overnight-oats',
    name: 'Overnight Oats Chia & Pisang',
    shortName: 'Oats Chia, Pisang',
    category: 'breakfast',
    kcal: 340,
    carbsG: 52,
    proteinG: 14,
    fatG: 8,
    serving: '1 mangkuk (250g)',
    tags: ['Serat Tinggi', 'Cepat'],
  },
  {
    id: 'bubur-oat-ayam',
    name: 'Bubur Oat Ayam Suwir Nusantara',
    shortName: 'Oat Ayam Suwir',
    category: 'breakfast',
    kcal: 365,
    carbsG: 42,
    proteinG: 28,
    fatG: 9,
    serving: '1 mangkuk',
    tags: ['Nusantara', 'High Protein'],
  },

  // Lunch
  {
    id: 'salmon-avocado-bowl',
    name: 'Salmon Panggang, Sayur & Alpukat',
    shortName: 'Salmon, Sayuran, Alpukat',
    category: 'lunch',
    kcal: 602,
    carbsG: 42,
    proteinG: 46,
    fatG: 28,
    serving: '1 bowl (380g)',
    tags: ['Mediterranean', 'Omega-3'],
  },
  {
    id: 'nasi-merah-ayam-taliwang',
    name: 'Nasi Merah & Ayam Bakar Rempah',
    shortName: 'Nasi Merah, Ayam Bakar',
    category: 'lunch',
    kcal: 495,
    carbsG: 54,
    proteinG: 42,
    fatG: 12,
    serving: '1 porsi lengkap',
    tags: ['Nusantara', 'Defisit Kalori'],
  },
  {
    id: 'gado-gado-clean',
    name: 'Gado-Gado Kukus & Telur Rebus',
    shortName: 'Gado-Gado, Telur',
    category: 'lunch',
    kcal: 380,
    carbsG: 36,
    proteinG: 19,
    fatG: 17,
    serving: '1 piring',
    tags: ['Vegetarian', 'Nusantara'],
  },
  {
    id: 'soto-ayam-bening',
    name: 'Soto Ayam Kampung Kuah Bening',
    shortName: 'Soto Ayam Bening',
    category: 'lunch',
    kcal: 415,
    carbsG: 38,
    proteinG: 34,
    fatG: 13,
    serving: '1 mangkuk + nasi',
    tags: ['Hangat', 'Nusantara'],
  },

  // Snack
  {
    id: 'watermelon-mint',
    name: 'Semangka Dingin & Daun Mint',
    shortName: 'Semangka Segar',
    category: 'snack',
    kcal: 95,
    carbsG: 22,
    proteinG: 2,
    fatG: 0,
    serving: '1 mangkuk (250g)',
    tags: ['Hidrasi', 'Rendah Kalori'],
  },
  {
    id: 'greek-yogurt-berry',
    name: 'Greek Yogurt Granola & Berry',
    shortName: 'Greek Yogurt, Berry',
    category: 'snack',
    kcal: 210,
    carbsG: 24,
    proteinG: 16,
    fatG: 5,
    serving: '1 cup (180g)',
    tags: ['Probiotik', 'High Protein'],
  },
  {
    id: 'edamame-sea-salt',
    name: 'Edamame Rebus Garam Laut',
    shortName: 'Edamame Rebus',
    category: 'snack',
    kcal: 160,
    carbsG: 14,
    proteinG: 14,
    fatG: 6,
    serving: '1 mangkuk (140g)',
    tags: ['Plant Protein', 'Gurih'],
  },
  {
    id: 'pisang-almond',
    name: 'Pisang Cavendish & Almond Panggang',
    shortName: 'Pisang, Almond',
    category: 'snack',
    kcal: 225,
    carbsG: 30,
    proteinG: 6,
    fatG: 10,
    serving: '1 porsi',
    tags: ['Pre-Workout', 'Energi'],
  },

  // Dinner
  {
    id: 'chicken-broccoli-quinoa',
    name: 'Dada Ayam Panggang, Brokoli & Quinoa',
    shortName: 'Ayam Panggang, Brokoli',
    category: 'dinner',
    kcal: 460,
    carbsG: 38,
    proteinG: 48,
    fatG: 12,
    serving: '1 bowl (340g)',
    tags: ['High Protein', 'Clean'],
  },
  {
    id: 'pepes-ikan-tahu',
    name: 'Pepes Ikan Kemangi & Tahu Kukus',
    shortName: 'Pepes Ikan, Tahu',
    category: 'dinner',
    kcal: 345,
    carbsG: 18,
    proteinG: 38,
    fatG: 13,
    serving: '1 porsi',
    tags: ['Nusantara', 'Low Carb'],
  },
  {
    id: 'sup-tahu-jamur',
    name: 'Sup Tahu Sutra, Jamur & Pokcoy',
    shortName: 'Sup Tahu Jamur',
    category: 'dinner',
    kcal: 260,
    carbsG: 20,
    proteinG: 18,
    fatG: 11,
    serving: '1 mangkuk hangat',
    tags: ['Ringan', 'Vegetarian'],
  },
  {
    id: 'steak-tempe-lalah',
    name: 'Steak Tempe Lada Hitam & Buncis',
    shortName: 'Steak Tempe, Buncis',
    category: 'dinner',
    kcal: 390,
    carbsG: 34,
    proteinG: 26,
    fatG: 16,
    serving: '1 piring',
    tags: ['Plant Protein', 'Nusantara'],
  },
];

export const WORKOUT_CATALOG: WorkoutCatalogItem[] = [
  {
    id: 'jogging-pagi',
    name: 'Lari Santai Pagi',
    durationMin: 20,
    kcalBurned: 102,
    intensity: 'Sedang',
    icon: 'run',
  },
  {
    id: 'padel-session',
    name: 'Main Padel / Badminton',
    durationMin: 60,
    kcalBurned: 420,
    intensity: 'Tinggi',
    icon: 'padel',
  },
  {
    id: 'hiit-cardio',
    name: 'HIIT Fat-Burn Express',
    durationMin: 20,
    kcalBurned: 240,
    intensity: 'Tinggi',
    icon: 'hiit',
  },
  {
    id: 'brisk-walk',
    name: 'Jalan Cepat 5.000 Langkah',
    durationMin: 40,
    kcalBurned: 195,
    intensity: 'Ringan',
    icon: 'walk',
  },
  {
    id: 'strength-gym',
    name: 'Latihan Beban Upper/Lower',
    durationMin: 45,
    kcalBurned: 285,
    intensity: 'Sedang',
    icon: 'gym',
  },
  {
    id: 'yoga-mobility',
    name: 'Yoga & Stretching Sore',
    durationMin: 30,
    kcalBurned: 120,
    intensity: 'Ringan',
    icon: 'yoga',
  },
];

export function getDateIsoOffset(offsetDays: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatShortDate(dateIso: string): string {
  const today = getDateIsoOffset(0);
  if (dateIso === today) {
    const [, m, d] = dateIso.split('-').map(Number);
    const dt = new Date(2026, (m || 1) - 1, d || 1);
    return dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
  }
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}
