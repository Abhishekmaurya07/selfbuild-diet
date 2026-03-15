import { useState } from 'react'
import { ProgressBar } from '../shared/UI.jsx'
import { ACTIVITY_LEVELS } from '../../utils/calculator.js'

export default function BasicInfoStep({ data, onChange, onNext, onBack }) {
  const [errors, setErrors] = useState({})

  function validate() {
    const errs = {}
    if (!data.name?.trim())          errs.name = 'Name is required'
    if (!data.age || data.age < 10 || data.age > 100) errs.age = 'Enter a valid age (10-100)'
    if (!data.gender)                errs.gender = 'Select a gender'
    if (!data.height || data.height < 100 || data.height > 250) errs.height = 'Enter height in cm (100-250)'
    if (!data.weight || data.weight < 20 || data.weight > 300)  errs.weight = 'Enter weight in kg (20-300)'
    if (!data.activityLevel)         errs.activityLevel = 'Select activity level'
    if (!data.dietPref)              errs.dietPref = 'Select diet preference'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleNext() {
    if (validate()) onNext()
  }

  function field(key, value) {
    onChange({ [key]: value })
    setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  const inputClass = (key) =>
    `w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition
     ${errors[key] ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white focus:border-primary-400'}`

  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-primary-50 to-white p-4">
      <div className="max-w-md mx-auto w-full pt-6 pb-10">
        <div className="mb-6">
          <ProgressBar current={2} total={4} />
        </div>

        <h1 className="text-xl font-bold text-gray-800 mb-1">Tell us about yourself</h1>
        <p className="text-sm text-gray-500 mb-6">Used to calculate your personalized calorie and nutrition targets.</p>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label className={labelClass}>Your Name</label>
            <input
              type="text"
              placeholder="e.g. Rahul"
              value={data.name || ''}
              onChange={e => field('name', e.target.value)}
              className={inputClass('name')}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Age & Gender */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Age (years)</label>
              <input
                type="number"
                placeholder="25"
                value={data.age || ''}
                onChange={e => field('age', Number(e.target.value))}
                className={inputClass('age')}
              />
              {errors.age && <p className="text-xs text-red-500 mt-1">{errors.age}</p>}
            </div>
            <div>
              <label className={labelClass}>Gender</label>
              <select
                value={data.gender || ''}
                onChange={e => field('gender', e.target.value)}
                className={inputClass('gender')}
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="text-xs text-red-500 mt-1">{errors.gender}</p>}
            </div>
          </div>

          {/* Height & Weight */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Height (cm)</label>
              <input
                type="number"
                placeholder="170"
                value={data.height || ''}
                onChange={e => field('height', Number(e.target.value))}
                className={inputClass('height')}
              />
              {errors.height && <p className="text-xs text-red-500 mt-1">{errors.height}</p>}
            </div>
            <div>
              <label className={labelClass}>Weight (kg)</label>
              <input
                type="number"
                placeholder="65"
                value={data.weight || ''}
                onChange={e => field('weight', Number(e.target.value))}
                className={inputClass('weight')}
              />
              {errors.weight && <p className="text-xs text-red-500 mt-1">{errors.weight}</p>}
            </div>
          </div>

          {/* Activity Level */}
          <div>
            <label className={labelClass}>Activity Level</label>
            <select
              value={data.activityLevel || ''}
              onChange={e => field('activityLevel', e.target.value)}
              className={inputClass('activityLevel')}
            >
              <option value="">Select your activity level</option>
              {ACTIVITY_LEVELS.map(a => (
                <option key={a.id} value={a.id}>{a.label}</option>
              ))}
            </select>
            {errors.activityLevel && <p className="text-xs text-red-500 mt-1">{errors.activityLevel}</p>}
          </div>

          {/* Diet Preference */}
          <div>
            <label className={labelClass}>Diet Preference</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'veg',     label: 'Vegetarian', icon: '🥗' },
                { id: 'non_veg', label: 'Non-Veg',    icon: '🍗' },
                { id: 'vegan',   label: 'Vegan',      icon: '🌱' },
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => field('dietPref', opt.id)}
                  className={`py-2.5 px-2 rounded-xl border-2 text-xs font-medium transition-all
                    ${data.dietPref === opt.id
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}
                  `}
                >
                  <div className="text-xl mb-1">{opt.icon}</div>
                  {opt.label}
                </button>
              ))}
            </div>
            {errors.dietPref && <p className="text-xs text-red-500 mt-1">{errors.dietPref}</p>}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition"
          >
            ← Back
          </button>
          <button
            onClick={handleNext}
            className="flex-[2] py-3 rounded-2xl bg-primary-500 text-white font-semibold hover:bg-primary-600 shadow-lg shadow-primary-200 transition"
          >
            Continue →
          </button>
        </div>
      </div>
    </div>
  )
}
