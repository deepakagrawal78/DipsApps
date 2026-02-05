export enum DietType {
  Standard = 'Standard',
  Pescatarian = 'Pescatarian',
  Vegetarian = 'Vegetarian (Lacto)',
  Eggetarian = 'Eggetarian',
  Vegan = 'Vegan',
  Jain = 'Jain'
}

export enum RegionCuisine {
  NorthIndian = 'North Indian',
  SouthIndian = 'South Indian',
  Mediterranean = 'Mediterranean',
  Continental = 'Continental'
}

export enum ActivityLevel {
  Sedentary = 1.2,
  LightlyActive = 1.375,
  ModeratelyActive = 1.55,
  VeryActive = 1.725,
  ExtraActive = 1.9
}

export interface UserProfile {
  name: string;
  age: number;
  gender: 'Male' | 'Female';
  weight: number; // kg
  height: number; // cm
  activityLevel: ActivityLevel;
  dietType: DietType;
  cuisinePreference: RegionCuisine;
  targetWeight: number;
  targetDate: string; // YYYY-MM-DD
  bmr: number;
  tdee: number;
  streakDays: number;
  subscriptionDaysEarned: number;
  isPremium: boolean;
}

export interface DailyLog {
  date: string;
  caloriesConsumed: number;
  proteinConsumed: number; // g
  steps: number;
  waterIntake: number; // glasses
  meals: {
    breakfast: MealItem[];
    lunch: MealItem[];
    dinner: MealItem[];
    snacks: MealItem[];
  };
}

export interface MealItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  unit: string; // e.g., "Katori", "Gram", "Piece"
  quantity: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'Supplement' | 'Gear' | 'Digital';
  price: number;
  image: string;
  recommendedFor?: string[]; // tags like 'low-protein', 'yoga'
}
