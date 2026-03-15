import { ProgressBar } from '../shared/UI.jsx'

// Goal icons map
const GOAL_OPTIONS = [
  {
    id: 'lose_weight',
    label: 'Lose Weight',
    icon: '⬇️',
    desc: 'Reduce body fat with a healthy caloric deficit and exercise',
    color: 'border-blue-400 bg-blue-50',
    selected: 'border-blue-500 bg-blue-100 shadow-md',
  },
  {
    id: 'gain_weight',
    label: 'Gain Weight',
    icon: '⬆️',
    desc: 'Build muscle and increase body mass with proper nutrition',
    color: 'border-green-400 bg-green-50',
    selected: 'border-green-500 bg-green-100 shadow-md',
  },
  {
    id: 'maintain',
    label: 'Stay Fit',
    icon: '⚖️',
    desc: 'Maintain current weight while improving fitness and health',
    color: 'border-purple-400 bg-purple-50',
    selected: 'border-purple-500 bg-purple-100 shadow-md',
  },
]

export default function GoalStep({ data, onChange, onNext }) {
  const selected = data.goal || null

  function handleSelect(goalId) {
    onChange({ goal: goalId })
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-primary-50 to-white p-4">
      <div className="max-w-md mx-auto w-full pt-8">
        {/* Header */}
        <div className="mb-6">
          <ProgressBar current={1} total={4} />
        </div>

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🌿</div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome to Self Build Diet</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Your personalized health plan, built around YOUR body.
          </p>
        </div>

        <h2 className="text-lg font-semibold text-gray-700 mb-4">What is your main goal?</h2>

        <div className="space-y-3">
          {GOAL_OPTIONS.map(opt => (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200
                ${selected === opt.id ? opt.selected : 'border-gray-200 bg-white hover:border-gray-300'}
              `}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{opt.icon}</span>
                <div>
                  <div className="font-semibold text-gray-800">{opt.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{opt.desc}</div>
                </div>
                {selected === opt.id && (
                  <span className="ml-auto text-primary-600 text-lg">✓</span>
                )}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onNext}
          disabled={!selected}
          className={`mt-8 w-full py-3.5 rounded-2xl font-semibold text-white transition-all duration-200
            ${selected
              ? 'bg-primary-500 hover:bg-primary-600 shadow-lg shadow-primary-200'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
          `}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
