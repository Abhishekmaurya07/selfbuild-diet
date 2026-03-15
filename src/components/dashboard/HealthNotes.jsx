import { Card } from '../shared/UI.jsx'
import { CONDITIONS } from '../../data/conditions.js'

export default function HealthNotes({ conditions, healthNotes }) {
  if (!conditions?.length && !healthNotes?.length) return null

  const selectedConditions = conditions
    .map(id => CONDITIONS.find(c => c.id === id))
    .filter(Boolean)

  return (
    <Card className="p-4">
      <h2 className="text-base font-semibold text-gray-800 mb-3">Health Notes for You</h2>

      {/* Condition summaries */}
      {selectedConditions.map(cond => (
        <div key={cond.id} className="mb-3 p-3 bg-amber-50 border border-amber-100 rounded-xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-base">{cond.icon}</span>
            <span className="text-sm font-semibold text-gray-700">{cond.label}</span>
          </div>
          <p className="text-xs text-gray-600 mb-2">{cond.note}</p>
          {cond.avoid.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-red-500 mb-1">Avoid:</p>
              <div className="flex flex-wrap gap-1">
                {cond.avoid.slice(0, 4).map(tag => (
                  <span key={tag} className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
                    {tag.replace(/_/g, ' ')}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* General disclaimer */}
      <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-xs text-blue-600">
          <strong>Reminder:</strong> This plan is based on general wellness guidelines. For serious conditions,
          always consult your doctor or registered dietitian before making dietary changes.
        </p>
      </div>
    </Card>
  )
}
