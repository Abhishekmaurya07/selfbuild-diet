import { useState } from 'react'
import { Card } from '../shared/UI.jsx'

function MealCard({ label, meal, time }) {
  const [expanded, setExpanded] = useState(false)
  if (!meal) return null

  const timeColors = {
    breakfast:       'bg-orange-100 text-orange-600',
    midMorningSnack: 'bg-yellow-100 text-yellow-600',
    lunch:           'bg-green-100 text-green-700',
    eveningSnack:    'bg-purple-100 text-purple-600',
    dinner:          'bg-blue-100 text-blue-600',
  }

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full text-left p-3 flex items-center gap-3 hover:bg-gray-50 transition"
      >
        <span className={`text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 ${timeColors[time] || 'bg-gray-100 text-gray-600'}`}>
          {label}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{meal.name}</p>
          <p className="text-xs text-gray-400">{meal.calories} kcal · P: {meal.protein}g · C: {meal.carbs}g · F: {meal.fat}g</p>
        </div>
        <span className="text-gray-300 text-xs flex-shrink-0">{expanded ? '▲' : '▼'}</span>
      </button>

      {expanded && (
        <div className="px-3 pb-3 bg-gray-50">
          <p className="text-xs text-gray-500 mb-2">{meal.description}</p>
          {meal.recipe && (
            <>
              <p className="text-xs font-semibold text-gray-600 mb-1">Ingredients:</p>
              <div className="grid grid-cols-2 gap-1">
                {meal.recipe.map((r, i) => (
                  <div key={i} className="text-xs text-gray-500 flex items-center gap-1">
                    <span className="text-primary-400">•</span> {r}
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="flex flex-wrap gap-1 mt-2">
            {meal.food_tags?.map(tag => (
              <span key={tag} className="text-xs bg-white border border-gray-200 text-gray-500 px-1.5 py-0.5 rounded-full">
                {tag.replace(/_/g, ' ')}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function MealPlan({ mealPlan, totalCalories }) {
  const slots = [
    { key: 'breakfast',       label: 'Breakfast'     },
    { key: 'midMorningSnack', label: 'Morning Snack' },
    { key: 'lunch',           label: 'Lunch'         },
    { key: 'eveningSnack',    label: 'Evening Snack' },
    { key: 'dinner',          label: 'Dinner'        },
  ]

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">Today's Meal Plan</h2>
        <span className="text-xs bg-primary-100 text-primary-600 px-2.5 py-1 rounded-full font-semibold">
          ~{totalCalories} kcal
        </span>
      </div>
      <p className="text-xs text-gray-400 mb-4">Tap any meal to see ingredients and details.</p>

      <div className="space-y-2">
        {slots.map(slot => (
          <MealCard
            key={slot.key}
            label={slot.label}
            meal={mealPlan[slot.key]}
            time={slot.key}
          />
        ))}
      </div>
    </Card>
  )
}
