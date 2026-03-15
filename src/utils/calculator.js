// ─── BMR & TDEE Calculator ────────────────────────────────────────────────────
// Uses Mifflin-St Jeor formula (most accurate for general population)

export const ACTIVITY_LEVELS = [
  { id: 'sedentary',   label: 'Sedentary (desk job, no exercise)',     multiplier: 1.2  },
  { id: 'light',       label: 'Lightly Active (1-3 days/week)',        multiplier: 1.375 },
  { id: 'moderate',    label: 'Moderately Active (3-5 days/week)',     multiplier: 1.55 },
  { id: 'active',      label: 'Very Active (6-7 days/week)',           multiplier: 1.725 },
  { id: 'very_active', label: 'Athlete (twice/day training)',          multiplier: 1.9  },
]

/**
 * Calculate BMR using Mifflin-St Jeor formula
 * @param {number} weightKg
 * @param {number} heightCm
 * @param {number} ageYears
 * @param {'male'|'female'|'other'} gender
 * @returns {number} BMR in kcal/day
 */
export function calculateBMR(weightKg, heightCm, ageYears, gender) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * ageYears
  if (gender === 'male')   return Math.round(base + 5)
  if (gender === 'female') return Math.round(base - 161)
  // 'other' -> average of male and female
  return Math.round(base - 78)
}

/**
 * Calculate TDEE from BMR and activity level
 */
export function calculateTDEE(bmr, activityId) {
  const level = ACTIVITY_LEVELS.find(a => a.id === activityId)
  const multiplier = level ? level.multiplier : 1.55
  return Math.round(bmr * multiplier)
}

/**
 * Calculate target calories based on goal
 * Takes illness into account:
 * - hyperthyroid gets higher baseline
 * - conditions affecting metabolism get smaller deficit/surplus
 */
export function calculateTargetCalories(tdee, goal, conditions = []) {
  const hasHyperthyroid = conditions.includes('hyperthyroid')
  const hasHypothyroid  = conditions.includes('hypothyroid')

  let target = tdee

  if (goal === 'lose_weight') {
    // Gentle deficit — avoid extreme cuts especially with thyroid issues
    const deficit = hasHypothyroid ? 250 : 400
    target = tdee - deficit
  } else if (goal === 'gain_weight') {
    // Moderate surplus — gentle for digestive conditions
    const hasDigestive = conditions.some(c => ['ibs', 'acidity', 'constipation'].includes(c))
    const surplus = hasDigestive ? 250 : 400
    target = tdee + surplus
    if (hasHyperthyroid) target = tdee + 600 // hyperthyroid burns more
  }
  // maintain → tdee

  return Math.round(target)
}

/**
 * Calculate BMI
 */
export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100
  return (weightKg / (heightM * heightM)).toFixed(1)
}

/**
 * Get BMI category
 */
export function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: 'blue' }
  if (bmi < 25)   return { label: 'Normal', color: 'green' }
  if (bmi < 30)   return { label: 'Overweight', color: 'yellow' }
  return { label: 'Obese', color: 'red' }
}

/**
 * Calculate ideal weight range (Hamwi method)
 */
export function getIdealWeightRange(heightCm, gender) {
  const heightInches = heightCm / 2.54
  const inchesOver5Ft = Math.max(0, heightInches - 60)
  let base = gender === 'male' ? 48 : 45.5
  let ideal = base + 2.7 * inchesOver5Ft // approx kg
  return { min: Math.round(ideal - 4), max: Math.round(ideal + 4) }
}

/**
 * Macro split based on goal
 * Returns { protein, carbs, fat } as % of total calories
 */
export function getMacroSplit(goal, conditions = []) {
  const hasDigestive = conditions.some(c => ['ibs', 'acidity', 'constipation'].includes(c))
  const hasDiabetes  = conditions.some(c => ['diabetes_type2', 'prediabetes'].includes(c))
  const hasPCOD      = conditions.includes('pcod')

  if (hasDiabetes || hasPCOD) {
    return { protein: 30, carbs: 40, fat: 30 } // lower carbs
  }
  if (goal === 'lose_weight') {
    return { protein: 35, carbs: 40, fat: 25 }
  }
  if (goal === 'gain_weight') {
    return hasDigestive
      ? { protein: 25, carbs: 55, fat: 20 }  // easy-digest carbs for digestion issues
      : { protein: 30, carbs: 50, fat: 20 }
  }
  return { protein: 25, carbs: 50, fat: 25 } // maintain
}

/**
 * Convert macro % to grams
 */
export function macroGrams(targetCalories, macroSplit) {
  return {
    protein: Math.round((targetCalories * macroSplit.protein / 100) / 4),
    carbs:   Math.round((targetCalories * macroSplit.carbs   / 100) / 4),
    fat:     Math.round((targetCalories * macroSplit.fat     / 100) / 9),
  }
}
