import {
  DIET_PROGRAMS,
  FOOD_CATALOG,
  WORKOUT_CATALOG,
  getDateIsoOffset,
} from '../data/nutrition';
import type {
  DayDiaryRecord,
  DiaryDatabase,
  DietProgram,
  FoodCatalogItem,
  MealSlotId,
  WorkoutCatalogItem,
} from '../types/diary';

const STORAGE_KEY = 'vitapulse_diary_portfolio_v1';

function createEmptyDay(dateIso: string): DayDiaryRecord {
  return {
    dateIso,
    meals: [],
    workouts: [],
    waterMl: 500,
    steps: 2400,
  };
}

function buildSeedDb(): DiaryDatabase {
  const today = getDateIsoOffset(0);
  const yesterday = getDateIsoOffset(-1);

  return {
    userName: 'Arya Fathul',
    activeProgramId: 'mediterranean',
    streakDays: 9,
    body: {
      heightCm: 174,
      weightKg: 68.4,
      targetWeightKg: 65.0,
      bodyFatPct: 17.8,
      lastUpdated: 'Hari ini, 07:30',
      historyKg: [
        { label: 'Mg 1', kg: 70.6 },
        { label: 'Mg 2', kg: 70.1 },
        { label: 'Mg 3', kg: 69.5 },
        { label: 'Mg 4', kg: 69.0 },
        { label: 'Kini', kg: 68.4 },
      ],
    },
    days: {
      [today]: {
        dateIso: today,
        // Seeded cleanly to echo the exact visual balance of the reference:
        // Breakfast 525 kcal + Lunch 602 kcal = 1127 kcal eaten; Burned 102 kcal; 1503 kcal left!
        meals: [
          {
            id: 'm-seed-1',
            foodId: 'bread-pb-egg',
            name: 'Roti Gandum, Telur & Selai Kacang',
            shortName: 'Roti, Telur, Selai Kacang',
            slot: 'breakfast',
            kcal: 410,
            carbsG: 44,
            proteinG: 22,
            fatG: 16,
            time: '07:45',
          },
          {
            id: 'm-seed-2',
            foodId: 'fresh-apple',
            name: 'Apel Fuji Segar & Madu',
            shortName: 'Apel',
            slot: 'breakfast',
            kcal: 115,
            carbsG: 28,
            proteinG: 1,
            fatG: 0,
            time: '08:05',
          },
          {
            id: 'm-seed-3',
            foodId: 'salmon-avocado-bowl',
            name: 'Salmon Panggang, Sayur & Alpukat',
            shortName: 'Salmon, Sayur, Alpukat',
            slot: 'lunch',
            kcal: 602,
            carbsG: 42,
            proteinG: 46,
            fatG: 28,
            time: '12:30',
          },
        ],
        workouts: [
          {
            id: 'w-seed-1',
            workoutId: 'jogging-pagi',
            name: 'Lari Santai Pagi',
            durationMin: 20,
            kcalBurned: 102,
            time: '06:40',
          },
        ],
        waterMl: 1750,
        steps: 6840,
      },
      [yesterday]: {
        dateIso: yesterday,
        meals: [
          {
            id: 'm-y-1',
            foodId: 'overnight-oats',
            name: 'Overnight Oats Chia & Pisang',
            shortName: 'Oats Chia, Pisang',
            slot: 'breakfast',
            kcal: 340,
            carbsG: 52,
            proteinG: 14,
            fatG: 8,
            time: '08:00',
          },
          {
            id: 'm-y-2',
            foodId: 'nasi-merah-ayam-taliwang',
            name: 'Nasi Merah & Ayam Bakar Rempah',
            shortName: 'Nasi Merah, Ayam Bakar',
            slot: 'lunch',
            kcal: 495,
            carbsG: 54,
            proteinG: 42,
            fatG: 12,
            time: '13:00',
          },
          {
            id: 'm-y-3',
            foodId: 'greek-yogurt-berry',
            name: 'Greek Yogurt Granola & Berry',
            shortName: 'Greek Yogurt, Berry',
            slot: 'snack',
            kcal: 210,
            carbsG: 24,
            proteinG: 16,
            fatG: 5,
            time: '16:15',
          },
          {
            id: 'm-y-4',
            foodId: 'chicken-broccoli-quinoa',
            name: 'Dada Ayam Panggang, Brokoli & Quinoa',
            shortName: 'Ayam Panggang, Brokoli',
            slot: 'dinner',
            kcal: 460,
            carbsG: 38,
            proteinG: 48,
            fatG: 12,
            time: '19:10',
          },
        ],
        workouts: [
          {
            id: 'w-y-1',
            workoutId: 'padel-session',
            name: 'Main Padel / Badminton',
            durationMin: 60,
            kcalBurned: 420,
            time: '18:00',
          },
        ],
        waterMl: 2500,
        steps: 9420,
      },
    },
  };
}

export function loadDiaryDb(): DiaryDatabase {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DiaryDatabase;
      if (parsed?.days && parsed?.body) return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  const fresh = buildSeedDb();
  saveDiaryDb(fresh);
  return fresh;
}

export function saveDiaryDb(db: DiaryDatabase): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore quota errors
  }
}

export function resetDiaryDb(): DiaryDatabase {
  const fresh = buildSeedDb();
  saveDiaryDb(fresh);
  return fresh;
}

export function getDayRecord(db: DiaryDatabase, dateIso: string): DayDiaryRecord {
  return db.days[dateIso] ?? createEmptyDay(dateIso);
}

export function getActiveProgram(db: DiaryDatabase): DietProgram {
  return (
    DIET_PROGRAMS.find((p) => p.id === db.activeProgramId) ?? DIET_PROGRAMS[0]
  );
}

export function computeDayTotals(day: DayDiaryRecord, program: DietProgram) {
  const eatenKcal = day.meals.reduce((s, m) => s + m.kcal, 0);
  const burnedKcal = day.workouts.reduce((s, w) => s + w.kcalBurned, 0);
  const carbsG = day.meals.reduce((s, m) => s + m.carbsG, 0);
  const proteinG = day.meals.reduce((s, m) => s + m.proteinG, 0);
  const fatG = day.meals.reduce((s, m) => s + m.fatG, 0);

  const effectiveGoal = program.dailyKcalGoal + burnedKcal;
  const kcalLeft = Math.max(0, effectiveGoal - eatenKcal);
  const progressRatio = Math.min(1, eatenKcal / Math.max(1, effectiveGoal));

  return {
    eatenKcal,
    burnedKcal,
    kcalLeft,
    effectiveGoal,
    progressRatio,
    carbsG,
    proteinG,
    fatG,
    carbsLeftG: Math.max(0, program.carbsGoalG - carbsG),
    proteinLeftG: Math.max(0, program.proteinGoalG - proteinG),
    fatLeftG: Math.max(0, program.fatGoalG - fatG),
  };
}

export function addMealToDay(
  db: DiaryDatabase,
  dateIso: string,
  food: FoodCatalogItem,
  slot: MealSlotId
): DiaryDatabase {
  const day = getDayRecord(db, dateIso);
  const nowStr = new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const nextDay: DayDiaryRecord = {
    ...day,
    meals: [
      ...day.meals,
      {
        id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        foodId: food.id,
        name: food.name,
        shortName: food.shortName,
        slot,
        kcal: food.kcal,
        carbsG: food.carbsG,
        proteinG: food.proteinG,
        fatG: food.fatG,
        time: nowStr,
      },
    ],
  };
  const nextDb: DiaryDatabase = {
    ...db,
    days: { ...db.days, [dateIso]: nextDay },
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function removeMealFromDay(
  db: DiaryDatabase,
  dateIso: string,
  mealEntryId: string
): DiaryDatabase {
  const day = getDayRecord(db, dateIso);
  const nextDay: DayDiaryRecord = {
    ...day,
    meals: day.meals.filter((m) => m.id !== mealEntryId),
  };
  const nextDb: DiaryDatabase = {
    ...db,
    days: { ...db.days, [dateIso]: nextDay },
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function addWorkoutToDay(
  db: DiaryDatabase,
  dateIso: string,
  workout: WorkoutCatalogItem
): DiaryDatabase {
  const day = getDayRecord(db, dateIso);
  const nowStr = new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
  const addedSteps =
    workout.icon === 'walk'
      ? 5000
      : workout.icon === 'run'
        ? 2600
        : workout.icon === 'padel'
          ? 3800
          : 1200;

  const nextDay: DayDiaryRecord = {
    ...day,
    steps: day.steps + addedSteps,
    workouts: [
      {
        id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        workoutId: workout.id,
        name: workout.name,
        durationMin: workout.durationMin,
        kcalBurned: workout.kcalBurned,
        time: nowStr,
      },
      ...day.workouts,
    ],
  };
  const nextDb: DiaryDatabase = {
    ...db,
    days: { ...db.days, [dateIso]: nextDay },
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function removeWorkoutFromDay(
  db: DiaryDatabase,
  dateIso: string,
  workoutEntryId: string
): DiaryDatabase {
  const day = getDayRecord(db, dateIso);
  const nextDay: DayDiaryRecord = {
    ...day,
    workouts: day.workouts.filter((w) => w.id !== workoutEntryId),
  };
  const nextDb: DiaryDatabase = {
    ...db,
    days: { ...db.days, [dateIso]: nextDay },
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function adjustWaterIntake(
  db: DiaryDatabase,
  dateIso: string,
  deltaMl: number
): DiaryDatabase {
  const day = getDayRecord(db, dateIso);
  const nextDay: DayDiaryRecord = {
    ...day,
    waterMl: Math.max(0, Math.min(4500, day.waterMl + deltaMl)),
  };
  const nextDb: DiaryDatabase = {
    ...db,
    days: { ...db.days, [dateIso]: nextDay },
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function updateBodyWeight(
  db: DiaryDatabase,
  newWeightKg: number,
  targetWeightKg?: number
): DiaryDatabase {
  const cleanWeight = Math.round(Math.max(35, Math.min(180, newWeightKg)) * 10) / 10;
  const cleanTarget =
    targetWeightKg !== undefined
      ? Math.round(Math.max(35, Math.min(180, targetWeightKg)) * 10) / 10
      : db.body.targetWeightKg;

  const updatedHistory = db.body.historyKg.map((pt, idx) =>
    idx === db.body.historyKg.length - 1 ? { ...pt, kg: cleanWeight } : pt
  );

  const nextDb: DiaryDatabase = {
    ...db,
    body: {
      ...db.body,
      weightKg: cleanWeight,
      targetWeightKg: cleanTarget,
      lastUpdated: 'Baru saja',
      historyKg: updatedHistory,
    },
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function switchDietProgram(
  db: DiaryDatabase,
  programId: string
): DiaryDatabase {
  const nextDb: DiaryDatabase = {
    ...db,
    activeProgramId: programId,
  };
  saveDiaryDb(nextDb);
  return nextDb;
}

export function getSmartMealRecommendations(kcalLeft: number): FoodCatalogItem[] {
  const fits = FOOD_CATALOG.filter((f) => f.kcal <= Math.max(250, kcalLeft));
  return [...fits]
    .sort((a, b) => b.proteinG - a.proteinG)
    .slice(0, 4);
}

export function getDefaultWorkout(): WorkoutCatalogItem {
  return WORKOUT_CATALOG[0];
}
