import { useState } from 'react'
import StatsCard from './StatsCard.jsx'
import DailyRoutine from './DailyRoutine.jsx'
import MealPlan from './MealPlan.jsx'
import YogaExercise from './YogaExercise.jsx'
import HealthNotes from './HealthNotes.jsx'
import { generatePlan } from '../../utils/planGenerator.js'

const GOAL_LABELS = { lose_weight: '⬇️ Lose Weight', gain_weight: '⬆️ Gain Weight', maintain: '⚖️ Stay Fit' }

const NAV_TABS = [
  { id: 'overview',  label: 'Overview',  icon: '📊' },
  { id: 'routine',   label: 'Routine',   icon: '🕐' },
  { id: 'meals',     label: 'Meals',     icon: '🍽️' },
  { id: 'exercise',  label: 'Fitness',   icon: '💪' },
]

export default function Dashboard({ profile, onReset }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [showReset, setShowReset] = useState(false)

  const plan = generatePlan({
    goal:      profile.goal,
    conditions: profile.conditions || [],
    dietPref:   profile.dietPref,
  })

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Welcome back,</p>
            <h1 className="text-base font-bold text-gray-800">{profile.name} 👋</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded-full font-medium">
              {GOAL_LABELS[profile.goal]}
            </span>
            <button
              onClick={() => setShowReset(true)}
              className="text-xs text-gray-400 hover:text-gray-600 transition px-2 py-1"
              title="Reset plan"
            >
              ⚙️
            </button>
          </div>
        </div>
      </div>

      {/* Reset confirmation modal */}
      {showReset && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-base font-bold text-gray-800 mb-2">Reset Your Plan?</h3>
            <p className="text-sm text-gray-500 mb-5">
              This will delete your current profile and take you back to onboarding.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowReset(false)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={onReset}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-medium"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {activeTab === 'overview' && (
          <>
            <StatsCard profile={profile} />
            {(profile.conditions?.length > 0) && (
              <HealthNotes conditions={profile.conditions} healthNotes={plan.healthNotes} />
            )}
          </>
        )}

        {activeTab === 'routine' && (
          <DailyRoutine schedule={plan.dailySchedule} />
        )}

        {activeTab === 'meals' && (
          <MealPlan mealPlan={plan.mealPlan} totalCalories={plan.totalCalories} />
        )}

        {activeTab === 'exercise' && (
          <YogaExercise yogaPlan={plan.yogaPlan} exercisePlan={plan.exercisePlan} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-10">
        <div className="max-w-md mx-auto flex">
          {NAV_TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 flex flex-col items-center gap-0.5 transition-colors
                ${activeTab === tab.id
                  ? 'text-primary-600'
                  : 'text-gray-400 hover:text-gray-600'}
              `}
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 w-12 h-0.5 bg-primary-500 rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
