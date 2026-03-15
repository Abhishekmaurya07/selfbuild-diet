import { useState } from 'react'
import { Card } from '../shared/UI.jsx'

function YogaCard({ pose }) {
  const [expanded, setExpanded] = useState(false)
  const diffColors = {
    beginner:     'bg-green-100 text-green-600',
    intermediate: 'bg-yellow-100 text-yellow-600',
    advanced:     'bg-red-100 text-red-600',
  }

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full text-left p-3 flex items-center gap-3 hover:bg-gray-50 transition"
      >
        <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
          🧘
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-800">{pose.name}</p>
          <p className="text-xs text-gray-400">{pose.english} · {pose.duration}</p>
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${diffColors[pose.difficulty]}`}>
            {pose.difficulty}
          </span>
          <span className="text-gray-300 text-xs">{expanded ? '▲' : '▼'}</span>
        </div>
      </button>
      {expanded && (
        <div className="px-3 pb-3 bg-purple-50 border-t border-purple-100">
          <p className="text-xs font-semibold text-purple-700 mb-1">Benefit:</p>
          <p className="text-xs text-gray-600 mb-2">{pose.benefit}</p>
          <p className="text-xs font-semibold text-purple-700 mb-1">How to do it:</p>
          <p className="text-xs text-gray-600">{pose.howTo}</p>
        </div>
      )}
    </div>
  )
}

function ExerciseItem({ ex }) {
  const intensityColors = {
    low:              'bg-green-100 text-green-600',
    moderate:         'bg-yellow-100 text-yellow-600',
    'moderate-high':  'bg-orange-100 text-orange-600',
    'low-moderate':   'bg-teal-100 text-teal-600',
    high:             'bg-red-100 text-red-600',
  }

  return (
    <div className="flex items-center gap-3 p-2.5 bg-blue-50 rounded-xl">
      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-sm flex-shrink-0">
        💪
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800">{ex.name}</p>
        <p className="text-xs text-gray-400">{ex.duration} · {ex.frequency}</p>
      </div>
      <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${intensityColors[ex.intensity] || 'bg-gray-100 text-gray-600'}`}>
        {ex.intensity}
      </span>
    </div>
  )
}

export default function YogaExercise({ yogaPlan, exercisePlan }) {
  const [tab, setTab] = useState('yoga')

  return (
    <Card className="p-4">
      <h2 className="text-base font-semibold text-gray-800 mb-3">Yoga & Exercise</h2>

      {/* Tabs */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
        {['yoga', 'exercise'].map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-1.5 rounded-lg text-sm font-medium transition-all capitalize
              ${tab === t ? 'bg-white shadow text-gray-800' : 'text-gray-500'}`}
          >
            {t === 'yoga' ? '🧘 Yoga' : '💪 Exercise'}
          </button>
        ))}
      </div>

      {tab === 'yoga' && (
        <div className="space-y-2">
          {yogaPlan.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-4">No specific yoga poses for your profile.</p>
          )}
          {yogaPlan.map(pose => (
            <YogaCard key={pose.id} pose={pose} />
          ))}
        </div>
      )}

      {tab === 'exercise' && (
        <div className="space-y-2">
          {exercisePlan.length === 0 && (
            <p className="text-sm text-gray-400 text-center py-4">No exercise plan generated.</p>
          )}
          {exercisePlan.map((ex, i) => (
            <ExerciseItem key={i} ex={ex} />
          ))}
        </div>
      )}
    </Card>
  )
}
