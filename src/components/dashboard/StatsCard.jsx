import { Card } from '../shared/UI.jsx'
import {
  calculateBMR, calculateTDEE, calculateTargetCalories,
  calculateBMI, getBMICategory, getMacroSplit, macroGrams
} from '../../utils/calculator.js'

const GOAL_LABELS = { lose_weight: 'Lose Weight', gain_weight: 'Gain Weight', maintain: 'Stay Fit' }

export default function StatsCard({ profile }) {
  const { weight, height, age, gender, activityLevel, goal, conditions } = profile
  const bmr    = calculateBMR(weight, height, age, gender)
  const tdee   = calculateTDEE(bmr, activityLevel)
  const target = calculateTargetCalories(tdee, goal, conditions)
  const bmi    = calculateBMI(weight, height)
  const bmiCat = getBMICategory(bmi)
  const macros = getMacroSplit(goal, conditions)
  const grams  = macroGrams(target, macros)

  const bmiColors = { blue: 'text-blue-500', green: 'text-green-500', yellow: 'text-yellow-500', red: 'text-red-500' }

  return (
    <div className="space-y-3">
      {/* Top stats row */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4">
          <p className="text-xs text-gray-400 mb-1">Target Calories</p>
          <p className="text-2xl font-bold text-primary-600">{target}</p>
          <p className="text-xs text-gray-400">kcal / day</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-gray-400 mb-1">BMI</p>
          <p className={`text-2xl font-bold ${bmiColors[bmiCat.color]}`}>{bmi}</p>
          <p className="text-xs text-gray-400">{bmiCat.label}</p>
        </Card>
      </div>

      {/* Maintenance & Goal */}
      <Card className="p-4">
        <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide font-medium">Calorie Breakdown</p>
        <div className="flex items-center justify-between">
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-700">{bmr}</p>
            <p className="text-xs text-gray-400">BMR</p>
          </div>
          <div className="text-gray-300 text-lg">→</div>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-700">{tdee}</p>
            <p className="text-xs text-gray-400">Maintenance</p>
          </div>
          <div className="text-gray-300 text-lg">→</div>
          <div className="text-center bg-primary-50 px-3 py-1.5 rounded-xl">
            <p className="text-sm font-bold text-primary-600">{target}</p>
            <p className="text-xs text-primary-400">{GOAL_LABELS[goal]}</p>
          </div>
        </div>
      </Card>

      {/* Macros */}
      <Card className="p-4">
        <p className="text-xs text-gray-400 mb-3 uppercase tracking-wide font-medium">Daily Macros</p>
        <div className="grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'Protein', value: grams.protein, pct: macros.protein, color: 'bg-red-100 text-red-600' },
            { label: 'Carbs',   value: grams.carbs,   pct: macros.carbs,   color: 'bg-yellow-100 text-yellow-600' },
            { label: 'Fat',     value: grams.fat,     pct: macros.fat,     color: 'bg-blue-100 text-blue-600' },
          ].map(m => (
            <div key={m.label} className={`rounded-xl p-2.5 ${m.color.split(' ')[0]}`}>
              <p className={`text-base font-bold ${m.color.split(' ')[1]}`}>{m.value}g</p>
              <p className="text-xs text-gray-500">{m.label}</p>
              <p className={`text-xs font-medium ${m.color.split(' ')[1]}`}>{m.pct}%</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Profile mini */}
      <Card className="p-3">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{age} yrs • {gender} • {height}cm • {weight}kg</span>
          <span className="bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full font-medium capitalize">
            {activityLevel?.replace('_', ' ')}
          </span>
        </div>
      </Card>
    </div>
  )
}
