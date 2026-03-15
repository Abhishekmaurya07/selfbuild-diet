import { useState } from 'react'
import { Card } from '../shared/UI.jsx'

const TYPE_STYLES = {
  meal:     { dot: 'bg-primary-500', bg: 'bg-primary-50',  border: 'border-primary-100' },
  exercise: { dot: 'bg-blue-500',    bg: 'bg-blue-50',     border: 'border-blue-100'    },
  wellness: { dot: 'bg-purple-400',  bg: 'bg-purple-50',   border: 'border-purple-100'  },
}

function ScheduleItem({ item, index }) {
  const [expanded, setExpanded] = useState(false)
  const style = TYPE_STYLES[item.type] || TYPE_STYLES.wellness
  const hasMeal = item.meal

  return (
    <div className="flex gap-3">
      {/* Timeline */}
      <div className="flex flex-col items-center">
        <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${style.dot}`} />
        {index < 99 && <div className="w-0.5 bg-gray-100 flex-1 mt-1" />}
      </div>

      {/* Content */}
      <div className={`flex-1 mb-3 rounded-xl border p-3 ${style.bg} ${style.border}`}>
        <div
          className="flex items-start justify-between cursor-pointer"
          onClick={() => hasMeal && setExpanded(e => !e)}
        >
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{item.time}</span>
            <p className="text-sm font-semibold text-gray-800 mt-0.5">{item.title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
          </div>
          {hasMeal && (
            <span className="text-xs text-gray-400 ml-2 mt-1">{expanded ? '▲' : '▼'}</span>
          )}
        </div>

        {/* Expanded meal detail */}
        {expanded && hasMeal && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-2 mb-3 text-center">
              {[
                ['Cal', item.meal.calories],
                ['P',   `${item.meal.protein}g`],
                ['C',   `${item.meal.carbs}g`],
              ].map(([label, val]) => (
                <div key={label} className="bg-white bg-opacity-70 rounded-lg py-1.5">
                  <p className="text-xs font-bold text-gray-700">{val}</p>
                  <p className="text-xs text-gray-400">{label}</p>
                </div>
              ))}
            </div>
            {item.meal.recipe && (
              <>
                <p className="text-xs font-semibold text-gray-600 mb-1">Ingredients:</p>
                <ul className="text-xs text-gray-500 space-y-0.5">
                  {item.meal.recipe.map((r, i) => (
                    <li key={i} className="flex items-center gap-1">
                      <span className="text-primary-400">•</span> {r}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function DailyRoutine({ schedule }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-800">Your Daily Routine</h2>
        <span className="text-xs text-gray-400">Tap meals to expand</span>
      </div>

      <div>
        {schedule.map((item, i) => (
          <ScheduleItem key={i} item={item} index={i} />
        ))}
      </div>
    </Card>
  )
}
