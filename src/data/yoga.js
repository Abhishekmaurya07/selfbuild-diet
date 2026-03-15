// ─── Yoga & Exercise Database ─────────────────────────────────────────────────
// Maps condition ids and goals to suitable exercises/yoga poses

export const YOGA_POSES = [
  {
    id: 'y1',
    name: 'Pawanmuktasana',
    english: 'Wind-Relieving Pose',
    condition: ['ibs', 'acidity', 'constipation'],
    goal: ['lose_weight', 'gain_weight', 'maintain'],
    duration: '1 min each side',
    difficulty: 'beginner',
    benefit: 'Releases gas, improves digestion, relieves bloating',
    howTo: 'Lie on back, bring knees to chest, hug them gently. Hold 30 sec.',
  },
  {
    id: 'y2',
    name: 'Vajrasana',
    english: 'Diamond / Thunderbolt Pose',
    condition: ['ibs', 'acidity', 'diabetes_type2', 'prediabetes'],
    goal: ['lose_weight', 'gain_weight', 'maintain'],
    duration: '5-10 mins after meals',
    difficulty: 'beginner',
    benefit: 'Only yoga pose done after eating. Aids digestion greatly.',
    howTo: 'Kneel and sit back on heels. Keep spine straight. Breathe slowly.',
  },
  {
    id: 'y3',
    name: 'Sarvangasana',
    english: 'Shoulder Stand',
    condition: ['hypothyroid'],
    goal: ['lose_weight', 'gain_weight', 'maintain'],
    duration: '2-3 mins',
    difficulty: 'intermediate',
    benefit: 'Stimulates thyroid gland, improves metabolism',
    howTo: 'Lie on back, raise legs and torso. Support lower back with hands.',
  },
  {
    id: 'y4',
    name: 'Halasana',
    english: 'Plow Pose',
    condition: ['hypothyroid'],
    goal: ['lose_weight', 'maintain'],
    duration: '1-2 mins',
    difficulty: 'intermediate',
    benefit: 'Stimulates thyroid, stretches spine',
    howTo: 'From Sarvangasana, lower feet behind head to touch floor.',
  },
  {
    id: 'y5',
    name: 'Balasana',
    english: "Child's Pose",
    condition: ['arthritis', 'ibs', 'acidity'],
    goal: ['lose_weight', 'gain_weight', 'maintain'],
    duration: '2-3 mins',
    difficulty: 'beginner',
    benefit: 'Gentle stretch, relieves back and joint pain, calms nervous system',
    howTo: 'Kneel, sit back, stretch arms forward on floor, rest forehead down.',
  },
  {
    id: 'y6',
    name: 'Viparita Karani',
    english: 'Legs Up The Wall',
    condition: ['arthritis', 'pcod', 'hypothyroid'],
    goal: ['lose_weight', 'gain_weight', 'maintain'],
    duration: '5-10 mins',
    difficulty: 'beginner',
    benefit: 'Improves circulation, reduces inflammation, calms hormones',
    howTo: 'Lie near wall, swing legs up against wall. Keep arms relaxed.',
  },
  {
    id: 'y7',
    name: 'Supta Matsyendrasana',
    english: 'Supine Spinal Twist',
    condition: ['constipation', 'ibs', 'arthritis'],
    goal: ['lose_weight', 'gain_weight', 'maintain'],
    duration: '1 min each side',
    difficulty: 'beginner',
    benefit: 'Massages digestive organs, stretches spine and hips',
    howTo: 'Lie on back, drop bent knees to one side. Hold and repeat other side.',
  },
]

export const EXERCISES = {
  lose_weight: {
    general: [
      { name: 'Brisk Walking', duration: '30-40 mins', intensity: 'moderate', frequency: 'daily' },
      { name: 'Jumping Jacks', duration: '10 mins', intensity: 'moderate', frequency: '5x/week' },
      { name: 'Bodyweight Squats', duration: '3 sets × 15 reps', intensity: 'moderate', frequency: '4x/week' },
      { name: 'Cycling (stationary)', duration: '25 mins', intensity: 'moderate', frequency: '5x/week' },
    ],
    arthritis: [
      { name: 'Swimming / Water Walking', duration: '30 mins', intensity: 'low', frequency: '5x/week' },
      { name: 'Chair Exercises', duration: '20 mins', intensity: 'low', frequency: 'daily' },
      { name: 'Gentle Stretching', duration: '15 mins', intensity: 'low', frequency: 'daily' },
    ],
    pcod: [
      { name: 'Strength Training (weights)', duration: '35 mins', intensity: 'moderate-high', frequency: '4x/week' },
      { name: 'Brisk Walking', duration: '30 mins', intensity: 'moderate', frequency: 'daily' },
      { name: 'HIIT (short bursts)', duration: '20 mins', intensity: 'high', frequency: '2x/week' },
    ],
  },
  gain_weight: {
    general: [
      { name: 'Strength Training (gym)', duration: '45 mins', intensity: 'high', frequency: '4x/week' },
      { name: 'Push-ups & Pull-ups', duration: '3 sets × 10 reps', intensity: 'moderate', frequency: '5x/week' },
      { name: 'Resistance Band Exercises', duration: '30 mins', intensity: 'moderate', frequency: '4x/week' },
    ],
    ibs: [
      { name: 'Light Resistance Training', duration: '30 mins', intensity: 'moderate', frequency: '3x/week' },
      { name: 'Walking', duration: '25 mins', intensity: 'low', frequency: 'daily' },
    ],
    arthritis: [
      { name: 'Water Aerobics', duration: '30 mins', intensity: 'low-moderate', frequency: '4x/week' },
      { name: 'Resistance Bands (seated)', duration: '25 mins', intensity: 'low', frequency: '4x/week' },
    ],
  },
  maintain: {
    general: [
      { name: 'Brisk Walking', duration: '30 mins', intensity: 'moderate', frequency: '5x/week' },
      { name: 'Yoga Flow', duration: '30 mins', intensity: 'low-moderate', frequency: '4x/week' },
      { name: 'Strength Training', duration: '35 mins', intensity: 'moderate', frequency: '3x/week' },
    ],
  },
}
