import { useState, useEffect } from 'react'
import GoalStep from './components/onboarding/GoalStep.jsx'
import BasicInfoStep from './components/onboarding/BasicInfoStep.jsx'
import ConditionStep from './components/onboarding/ConditionStep.jsx'
import SummaryStep from './components/onboarding/SummaryStep.jsx'
import Dashboard from './components/dashboard/Dashboard.jsx'

const STORAGE_KEY = 'selfbuilddiet_profile'

const STEPS = ['goal', 'basicInfo', 'conditions', 'summary']

function App() {
  // Try to load existing profile from localStorage
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const [step, setStep]     = useState(0)
  const [formData, setFormData] = useState({
    goal:          null,
    name:          '',
    age:           '',
    gender:        '',
    height:        '',
    weight:        '',
    activityLevel: '',
    dietPref:      '',
    conditions:    [],
  })

  // If profile exists, show dashboard directly
  if (profile) {
    return (
      <Dashboard
        profile={profile}
        onReset={() => {
          localStorage.removeItem(STORAGE_KEY)
          setProfile(null)
          setStep(0)
          setFormData({
            goal: null, name: '', age: '', gender: '',
            height: '', weight: '', activityLevel: '', dietPref: '', conditions: [],
          })
        }}
      />
    )
  }

  function updateFormData(patch) {
    setFormData(prev => ({ ...prev, ...patch }))
  }

  function handleNext() {
    setStep(s => Math.min(s + 1, STEPS.length - 1))
  }

  function handleBack() {
    setStep(s => Math.max(s - 1, 0))
  }

  function handleConfirm() {
    const finalProfile = { ...formData, createdAt: new Date().toISOString() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(finalProfile))
    setProfile(finalProfile)
  }

  const currentStep = STEPS[step]

  return (
    <>
      {currentStep === 'goal' && (
        <GoalStep
          data={formData}
          onChange={updateFormData}
          onNext={handleNext}
        />
      )}
      {currentStep === 'basicInfo' && (
        <BasicInfoStep
          data={formData}
          onChange={updateFormData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {currentStep === 'conditions' && (
        <ConditionStep
          data={formData}
          onChange={updateFormData}
          onNext={handleNext}
          onBack={handleBack}
        />
      )}
      {currentStep === 'summary' && (
        <SummaryStep
          data={formData}
          onConfirm={handleConfirm}
          onBack={handleBack}
        />
      )}
    </>
  )
}

export default App
