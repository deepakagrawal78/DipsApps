import { ActivityLevel, UserProfile } from '../types';

// Mifflin-St Jeor Equation
export const calculateBMR = (
  weight: number,
  height: number,
  age: number,
  gender: 'Male' | 'Female'
): number => {
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === 'Male') {
    bmr += 5;
  } else {
    bmr -= 161;
  }
  return Math.round(bmr);
};

export const calculateTDEE = (bmr: number, activityLevel: ActivityLevel): number => {
  return Math.round(bmr * activityLevel);
};

export const calculateFeasibility = (
  currentWeight: number,
  targetWeight: number,
  targetDateStr: string,
  tdee: number
): { feasible: boolean; message: string; requiredDeficit: number } => {
  const targetDate = new Date(targetDateStr);
  const today = new Date();
  const diffTime = Math.abs(targetDate.getTime() - today.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return { feasible: false, message: "Date must be in the future", requiredDeficit: 0 };

  const weightDiff = currentWeight - targetWeight;
  const totalCaloriesToBurn = weightDiff * 7700; // approx 7700 kcal per kg
  const dailyDeficit = Math.round(totalCaloriesToBurn / diffDays);
  
  // Safety Floors
  const MIN_CALORIES = 1200; // Simplified floor
  const maxSafeDeficit = tdee - MIN_CALORIES;

  if (weightDiff < 0) {
     return { feasible: true, message: "Weight gain goal set.", requiredDeficit: -500 }; // Simple logic for gain
  }

  if (dailyDeficit > 1000) { // > 1kg per week roughly
     return { feasible: false, message: "Unsafe rate of loss (>1kg/week). Extend date.", requiredDeficit: dailyDeficit };
  }

  if (dailyDeficit > maxSafeDeficit) {
    return { feasible: false, message: `Requires eating below ${MIN_CALORIES} kcal. Not sustainable.`, requiredDeficit: dailyDeficit };
  }

  return { feasible: true, message: "Goal is challenging but achievable.", requiredDeficit: dailyDeficit };
};

// The Dynamic Recalculation Engine (DRE) Logic
export const recalculateWeeklyTargets = (
  weeklyBudget: number,
  consumedSoFar: number,
  daysRemaining: number,
  safetyFloor: number = 1400
): { newDailyTarget: number; warning?: string } => {
  if (daysRemaining <= 0) return { newDailyTarget: 0 };

  const remainingBudget = weeklyBudget - consumedSoFar;
  let newTarget = Math.round(remainingBudget / daysRemaining);

  if (newTarget < safetyFloor) {
    return {
      newDailyTarget: safetyFloor,
      warning: "Catastrophe Protection: Target dropped below safety floor. Date extended automatically."
    };
  }

  return { newDailyTarget: newTarget };
};
