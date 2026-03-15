// ─── Plan Generator ───────────────────────────────────────────────────────────
// Generates a personalized daily routine, meal plan, and yoga/exercise plan
// based on user profile (goal + conditions + diet preference).

import { MEALS } from '../data/meals.js'
import { YOGA_POSES, EXERCISES } from '../data/yoga.js'
import { CONDITIONS } from '../data/conditions.js'

/**
 * Collect all avoid/prefer tags from selected conditions
 */
function getConditionFilters(selectedConditionIds) {
  const avoidTags  = new Set()
  const preferTags = new Set()
  const notes      = []

  selectedConditionIds.forEach(id => {
    const cond = CONDITIONS.find(c => c.id === id)
    if (!cond) return
    cond.avoid.forEach(t  => avoidTags.add(t))
    cond.prefer.forEach(t => preferTags.add(t))
    notes.push(cond.note)
  })

  return { avoidTags, preferTags, notes }
}

/**
 * Score a meal based on how well it fits conditions and goal
 */
function scoreMeal(meal, goal, avoidTags, preferTags, dietPref) {
  let score = 0

  // Diet preference must match
  if (!meal.diet.includes(dietPref) && !(dietPref === 'non_veg' && meal.diet.includes('veg'))) {
    return -999 // eliminate
  }

  // Penalize dishes to avoid
  for (const tag of avoidTags) {
    if (meal.food_tags.includes(tag)) score -= 30
  }

  // Reward preferred tags
  for (const tag of preferTags) {
    if (meal.food_tags.includes(tag)) score += 15
  }

  // Goal fit score
  if (meal.goal.includes(goal)) score += 25

  return score
}

/**
 * Pick best meal for a time slot
 */
function pickMeal(timeSlot, goal, avoidTags, preferTags, dietPref, usedIds = new Set()) {
  const candidates = MEALS
    .filter(m => m.time === timeSlot && !usedIds.has(m.id))
    .map(m => ({ ...m, score: scoreMeal(m, goal, avoidTags, preferTags, dietPref) }))
    .filter(m => m.score > -999)
    .sort((a, b) => b.score - a.score)

  return candidates[0] || null
}

/**
 * Generate a full day meal plan
 */
export function generateMealPlan(goal, conditions, dietPref) {
  const { avoidTags, preferTags } = getConditionFilters(conditions)
  const usedIds = new Set()
  const plan = {}

  const slots = ['breakfast', 'snack', 'lunch', 'snack', 'dinner']
  const slotKeys = ['breakfast', 'midMorningSnack', 'lunch', 'eveningSnack', 'dinner']

  slots.forEach((slot, i) => {
    const meal = pickMeal(slot, goal, avoidTags, preferTags, dietPref, usedIds)
    if (meal) {
      plan[slotKeys[i]] = meal
      usedIds.add(meal.id)
    }
  })

  return plan
}

/**
 * Generate yoga recommendations based on conditions and goal
 */
export function generateYogaPlan(conditions, goal) {
  const relevant = YOGA_POSES.filter(pose =>
    pose.condition.some(c => conditions.includes(c)) ||
    pose.goal.includes(goal)
  )

  // Deduplicate and limit to 4 poses
  const seen = new Set()
  const result = []
  relevant.forEach(p => {
    if (!seen.has(p.id) && result.length < 4) {
      seen.add(p.id)
      result.push(p)
    }
  })

  // If fewer than 2, add general beginner poses
  if (result.length < 2) {
    YOGA_POSES.forEach(p => {
      if (!seen.has(p.id) && result.length < 4) {
        seen.add(p.id)
        result.push(p)
      }
    })
  }

  return result
}

/**
 * Generate exercise plan based on conditions and goal
 */
export function generateExercisePlan(conditions, goal) {
  const base = EXERCISES[goal]?.general || EXERCISES['maintain'].general

  // Check for condition-specific overrides
  let condSpecific = null
  for (const cond of conditions) {
    if (EXERCISES[goal]?.[cond]) {
      condSpecific = EXERCISES[goal][cond]
      break
    }
  }

  return condSpecific || base
}

/**
 * Generate condition-specific health notes & tips
 */
export function generateHealthNotes(conditions) {
  const { notes } = getConditionFilters(conditions)
  return notes
}

/**
 * Build a full daily schedule (time-based routine)
 */
export function generateDailySchedule(mealPlan, goal, conditions) {
  const hasDigestive = conditions.some(c => ['ibs', 'acidity', 'constipation'].includes(c))
  const hasJoint     = conditions.some(c => ['arthritis'].includes(c))
  const hasDiabetes  = conditions.some(c => ['diabetes_type2', 'prediabetes'].includes(c))

  const schedule = [
    {
      time: '6:00 AM',
      title: 'Wake Up',
      description: hasDigestive
        ? 'Start with 1 glass warm water with lemon (no spice). Gentle on stomach.'
        : 'Start with 1-2 glasses warm water. Sets digestion in motion.',
      type: 'wellness',
    },
    {
      time: '6:15 AM',
      title: 'Morning Yoga / Walk',
      description: hasJoint
        ? 'Gentle stretching and chair yoga (15-20 mins). Avoid impact.'
        : 'Yoga or brisk walk (20-30 mins). Best time for fat burn.',
      type: 'exercise',
    },
    {
      time: '8:00 AM',
      title: 'Breakfast',
      description: mealPlan.breakfast
        ? `${mealPlan.breakfast.name} (~${mealPlan.breakfast.calories} kcal)`
        : 'Have a nutritious breakfast',
      type: 'meal',
      meal: mealPlan.breakfast,
    },
    {
      time: '10:30 AM',
      title: 'Mid-Morning Snack',
      description: mealPlan.midMorningSnack
        ? `${mealPlan.midMorningSnack.name} (~${mealPlan.midMorningSnack.calories} kcal)`
        : 'Light, healthy snack',
      type: 'meal',
      meal: mealPlan.midMorningSnack,
    },
    {
      time: '1:00 PM',
      title: 'Lunch',
      description: mealPlan.lunch
        ? `${mealPlan.lunch.name} (~${mealPlan.lunch.calories} kcal)`
        : 'Balanced lunch',
      type: 'meal',
      meal: mealPlan.lunch,
    },
    ...(hasDiabetes ? [{
      time: '1:15 PM',
      title: 'Post-Lunch Walk',
      description: '10-15 min gentle walk after lunch. Helps control blood sugar spike.',
      type: 'exercise',
    }] : []),
    {
      time: '4:00 PM',
      title: 'Evening Snack',
      description: mealPlan.eveningSnack
        ? `${mealPlan.eveningSnack.name} (~${mealPlan.eveningSnack.calories} kcal)`
        : 'Healthy evening snack',
      type: 'meal',
      meal: mealPlan.eveningSnack,
    },
    {
      time: '5:30 PM',
      title: 'Main Exercise Session',
      description: goal === 'gain_weight'
        ? 'Strength training / resistance exercises (30-45 mins)'
        : 'Cardio + strength training mix (30-40 mins)',
      type: 'exercise',
    },
    {
      time: '8:00 PM',
      title: 'Dinner',
      description: mealPlan.dinner
        ? `${mealPlan.dinner.name} (~${mealPlan.dinner.calories} kcal). Dine before 8:30 PM.`
        : 'Light, early dinner',
      type: 'meal',
      meal: mealPlan.dinner,
    },
    {
      time: '9:30 PM',
      title: 'Wind Down',
      description: hasDigestive
        ? 'Vajrasana (5 min sit) or gentle walk. Avoid screen time 30 min before bed.'
        : 'Light stretching or meditation. Avoid heavy screen time.',
      type: 'wellness',
    },
    {
      time: '10:30 PM',
      title: 'Sleep',
      description: '7-8 hours of good sleep is essential for your goal. Set an alarm.',
      type: 'wellness',
    },
  ]

  return schedule
}

/**
 * Master plan generator — returns everything the dashboard needs
 */
export function generatePlan(userProfile) {
  const { goal, conditions, dietPref } = userProfile

  const mealPlan      = generateMealPlan(goal, conditions, dietPref)
  const yogaPlan      = generateYogaPlan(conditions, goal)
  const exercisePlan  = generateExercisePlan(conditions, goal)
  const dailySchedule = generateDailySchedule(mealPlan, goal, conditions)
  const healthNotes   = generateHealthNotes(conditions)

  // Total daily calories from meal plan
  const totalCalories = Object.values(mealPlan)
    .filter(Boolean)
    .reduce((sum, m) => sum + (m.calories || 0), 0)

  return {
    mealPlan,
    yogaPlan,
    exercisePlan,
    dailySchedule,
    healthNotes,
    totalCalories,
  }
}
