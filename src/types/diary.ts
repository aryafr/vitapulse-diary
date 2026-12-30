export type NavTabId = 'diary' | 'workout' | 'nutrition' | 'profile';
export type MealSlotId = 'breakfast' | 'lunch' | 'snack' | 'dinner';
export type ThemeMode = 'day' | 'night';
export type ShowcaseMode = 'showcase' | 'mobile';

export interface DietProgram {
  id: string;
  name: string;
  subtitle: string;
  dailyKcalGoal: number;
  carbsGoalG: number;
  proteinGoalG: number;
  fatGoalG: number;
  waterGoalMl: number;
}

export interface FoodCatalogItem {
  id: string;
  name: string;
  shortName: string;
  category: MealSlotId;
  kcal: number;
  carbsG: number;
  proteinG: number;
  fatG: number;
  serving: string;
  tags: string[];
}

export interface LoggedMealEntry {
  id: string;
  foodId: string;
  name: string;
  shortName: string;
  slot: MealSlotId;
  kcal: number;
  carbsG: number;
  proteinG: number;
  fatG: number;
  time: string;
}

export interface WorkoutCatalogItem {
  id: string;
  name: string;
  durationMin: number;
  kcalBurned: number;
  intensity: 'Ringan' | 'Sedang' | 'Tinggi';
  icon: 'run' | 'padel' | 'hiit' | 'walk' | 'yoga' | 'gym';
}

export interface LoggedWorkoutEntry {
  id: string;
  workoutId: string;
  name: string;
  durationMin: number;
  kcalBurned: number;
  time: string;
}

export interface BodyMetrics {
  heightCm: number;
  weightKg: number;
  targetWeightKg: number;
  bodyFatPct: number;
  lastUpdated: string;
  historyKg: { label: string; kg: number }[];
}

export interface DayDiaryRecord {
  dateIso: string;
  meals: LoggedMealEntry[];
  workouts: LoggedWorkoutEntry[];
  waterMl: number;
  steps: number;
}

export interface DiaryDatabase {
  userName: string;
  activeProgramId: string;
  body: BodyMetrics;
  streakDays: number;
  days: Record<string, DayDiaryRecord>;
}
