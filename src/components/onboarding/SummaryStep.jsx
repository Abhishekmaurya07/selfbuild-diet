import { ProgressBar, Card } from '../shared/UI.jsx'
import {
  calculateBMR, calculateTDEE, calculateTargetCalories,
  calculateBMI, getBMICategory, getIdealWeightRange, getMacroSplit, macroGrams
} from '../../utils/calculator.js'
import { CONDITIONS } from '../../data/conditions.js'

const GOAL_LABELS = {
  lose_weight: 'Lose Weight',
  gain_weight: 'Gain Weight',
  maintain:    'Stay Fit',
}

export default function SummaryStep({ data, onConfirm, onBack }) {
  const bmr    = calculateBMR(data.weight, data.height, data.age, data.gender)
  const tdee   = calculateTDEE(bmr, data.activityLevel)
  const target = calculateTargetCalories(tdee, data.goal, data.conditions)
  const bmi    = calculateBMI(data.weight, data.height)
  const bmiCat = getBMICategory(bmi)
  const ideal  = getIdealWeightRange(data.height, data.gender)
  const macros = getMacroSplit(data.goal, data.conditions)
  const grams  = macroGrams(target, macros)

  const selectedConditions = (data.conditions || []).map(id => CONDITIONS.find(c => c.id === id)).filter(Boolean)

  const bmiColors = {
    blue:   'text-blue-600 bg-blue-50',
    green:  'text-green-600 bg-green-50',
    yellow: 'text-yellow-600 bg-yellow-50',
    red:    'text-red-600 bg-red-50',
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-primary-50 to-white p-4">
      <div className="max-w-md mx-auto w-full pt-6 pb-12">
        <div className="mb-6">
          <ProgressBar current={4} total={4} />
        </div>

        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🎯</div>
          <h1 className="text-xl font-bold text-gray-800">Your Health Summary</h1>
          <p className="text-sm text-gray-500 mt-1">Review your profile before we build your plan</p>
        </div>

        {/* BMI Card */}
        <Card className="p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Body Mass Index</p>
              <p className="text-3xl font-bold text-gray-800">{bmi}</p>
              <p className="text-xs text-gray-500 mt-1">Ideal range for you: {ideal.min}–{ideal.max} kg</p>
            </div>
            <span className={`text-sm font-semibold px-3 py-1.5 rounded-full ${bmiColors[bmiCat.color]}`}>
              {bmiCat.label}
            </span>
          </div>
        </Card>

        {/* Calories Card */}
        <Card className="p-4 mb-4">
          <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">Daily Calorie Targets</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-gray-50 rounded-xl p-2">
              <p className="text-lg font-bold text-gray-800">{bmr}</p>
              <p className="text-xs text-gray-500">BMR</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-2">
              <p className="text-lg font-bold text-gray-800">{tdee}</p>
              <p className="text-xs text-gray-500">Maintenance</p>
            </div>
            <div className="bg-primary-50 rounded-xl p-2 border border-primary-200">
              <p className="text-lg font-bold text-primary-600">{target}</p>
              <p className="text-xs text-primary-500">Your Target</p>
            </div>
          </div>
        </Card>

        {/* Macros Card */}
        <Card className="p-4 mb-4">
          <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">Daily Macro Targets</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: 'Protein', value: grams.protein, unit: 'g', color: 'text-red-600 bg-red-50' },
              { label: 'Carbs',   value: grams.carbs,   unit: 'g', color: 'text-yellow-600 bg-yellow-50' },
              { label: 'Fat',     value: grams.fat,     unit: 'g', color: 'text-blue-600 bg-blue-50' },
            ].map(m => (
              <div key={m.label} className={`rounded-xl p-2 ${m.color.split(' ')[1]}`}>
                <p className={`text-lg font-bold ${m.color.split(' ')[0]}`}>{m.value}{m.unit}</p>
                <p className="text-xs text-gray-500">{m.label}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Profile summary */}
        <Card className="p-4 mb-4">
          <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">Your Profile</p>
          <div className="space-y-1.5">
            {[
              ['Goal',            GOAL_LABELS[data.goal]],
              ['Name',            data.name],
              ['Age / Gender',    `${data.age} yrs / ${data.gender}`],
              ['Height / Weight', `${data.height} cm / ${data.weight} kg`],
              ['Diet',            data.dietPref],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-gray-500">{label}</span>
                <span className="font-medium text-gray-800 capitalize">{value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Conditions */}
        {selectedConditions.length > 0 && (
          <Card className="p-4 mb-4">
            <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">Health Conditions</p>
            <div className="flex flex-wrap gap-2">
              {selectedConditions.map(c => (
                <span key={c.id} className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                  {c.icon} {c.label}
                </span>
              ))}
            </div>
          </Card>
        )}

        <p className="text-xs text-gray-400 text-center mb-5">
          This is not medical advice. Always consult a healthcare professional.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition"
          >
            ← Back
          </button>
          <button
            onClick={onConfirm}
            className="flex-[2] py-3 rounded-2xl bg-primary-500 text-white font-semibold hover:bg-primary-600 shadow-lg shadow-primary-200 transition"
          >
            Build My Plan 🚀
          </button>
        </div>
      </div>
    </div>
  )
}
