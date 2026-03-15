import { ProgressBar, Badge } from '../shared/UI.jsx'
import { CONDITIONS, CONDITION_CATEGORIES } from '../../data/conditions.js'

export default function ConditionStep({ data, onChange, onNext, onBack }) {
  const selected = data.conditions || []

  function toggle(id) {
    if (selected.includes(id)) {
      onChange({ conditions: selected.filter(c => c !== id) })
    } else {
      onChange({ conditions: [...selected, id] })
    }
  }

  // Group conditions by category
  const grouped = Object.entries(CONDITION_CATEGORIES).reduce((acc, [key, cat]) => {
    acc[key] = { ...cat, items: CONDITIONS.filter(c => c.category === key) }
    return acc
  }, {})

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-primary-50 to-white p-4">
      <div className="max-w-md mx-auto w-full pt-6 pb-12">
        <div className="mb-6">
          <ProgressBar current={3} total={4} />
        </div>

        <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-800">Any health conditions?</h1>
          <p className="text-sm text-gray-500 mt-1">
            Select all that apply. This helps us customize your diet and exercise plan safely.
            You can skip this if none apply.
          </p>
        </div>

        {/* No condition option */}
        <button
          onClick={() => onChange({ conditions: [] })}
          className={`w-full text-left p-3 rounded-xl border-2 mb-4 transition-all
            ${selected.length === 0
              ? 'border-primary-400 bg-primary-50 text-primary-700'
              : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}
          `}
        >
          <span className="text-lg mr-2">✅</span>
          <span className="font-medium text-sm">I have no specific conditions</span>
        </button>

        {/* Conditions by category */}
        {Object.entries(grouped).map(([key, cat]) => (
          <div key={key} className="mb-5">
            <div className="flex items-center gap-2 mb-2">
              <Badge color={cat.color}>{cat.label}</Badge>
            </div>
            <div className="space-y-2">
              {cat.items.map(cond => {
                const isSelected = selected.includes(cond.id)
                return (
                  <button
                    key={cond.id}
                    onClick={() => toggle(cond.id)}
                    className={`w-full text-left p-3 rounded-xl border-2 transition-all
                      ${isSelected
                        ? 'border-primary-400 bg-primary-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{cond.icon}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-800">{cond.label}</div>
                        <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">{cond.note}</div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-colors
                        ${isSelected ? 'border-primary-500 bg-primary-500' : 'border-gray-300'}`}
                      >
                        {isSelected && (
                          <svg viewBox="0 0 20 20" fill="white" className="w-4 h-4 m-auto">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        {selected.length > 0 && (
          <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-xs text-amber-700">
              <strong>Note:</strong> This app provides general wellness guidance only — not medical advice.
              Please consult your doctor before making significant diet or exercise changes.
            </p>
          </div>
        )}

        <div className="flex gap-3 mt-4">
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition"
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            className="flex-[2] py-3 rounded-2xl bg-primary-500 text-white font-semibold hover:bg-primary-600 shadow-lg shadow-primary-200 transition"
          >
            {selected.length > 0 ? `Continue with ${selected.length} condition${selected.length > 1 ? 's' : ''} →` : 'Skip & Continue →'}
          </button>
        </div>
      </div>
    </div>
  )
}
