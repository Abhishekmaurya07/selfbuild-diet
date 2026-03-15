// ─── Medical Conditions Database ────────────────────────────────────────────
// Each condition has an id, label, category, what to avoid, what to prioritize,
// and special notes used by the plan generator.

export const CONDITIONS = [
  // ── Category 1: Digestive & Stomach ─────────────────────────────────────
  {
    id: 'ibs',
    label: 'IBS / Irritable Bowel',
    category: 'digestive',
    icon: '🫀',
    avoid: ['raw_salad', 'spicy', 'beans_large', 'carbonated', 'fried', 'caffeine_excess'],
    prefer: ['easy_digest', 'cooked_veg', 'probiotic', 'low_fiber_cooked'],
    note: 'Eat smaller, frequent meals. Avoid trigger foods. Include curd/yogurt daily.',
  },
  {
    id: 'acidity',
    label: 'Acidity / GERD',
    category: 'digestive',
    icon: '🔥',
    avoid: ['spicy', 'fried', 'caffeine_excess', 'citrus', 'carbonated', 'chocolate'],
    prefer: ['easy_digest', 'alkaline', 'cooked_veg', 'low_acid'],
    note: 'Never eat on empty stomach. Avoid lying down for 2 hrs after meals.',
  },
  {
    id: 'constipation',
    label: 'Constipation',
    category: 'digestive',
    icon: '💧',
    avoid: ['processed', 'low_fiber', 'fried', 'dairy_excess'],
    prefer: ['high_fiber', 'warm_water', 'fruits', 'cooked_veg'],
    note: 'Drink minimum 2.5L water daily. Start day with warm lemon water.',
  },

  // ── Category 2: Blood Sugar ──────────────────────────────────────────────
  {
    id: 'diabetes_type2',
    label: 'Type 2 Diabetes',
    category: 'blood_sugar',
    icon: '🩸',
    avoid: ['high_gi', 'sugar', 'white_rice_large', 'fruit_juice', 'refined_carbs'],
    prefer: ['low_gi', 'high_fiber', 'lean_protein', 'complex_carbs', 'non_starchy_veg'],
    note: 'Eat every 3 hrs. Never skip meals. Prefer millet, oats, brown rice.',
  },
  {
    id: 'prediabetes',
    label: 'Pre-Diabetes',
    category: 'blood_sugar',
    icon: '⚠️',
    avoid: ['high_gi', 'sugar', 'refined_carbs', 'fruit_juice'],
    prefer: ['low_gi', 'high_fiber', 'lean_protein', 'complex_carbs'],
    note: 'Good time to reverse with diet. Aim 30 min brisk walk daily.',
  },

  // ── Category 3: Thyroid ──────────────────────────────────────────────────
  {
    id: 'hypothyroid',
    label: 'Hypothyroidism',
    category: 'thyroid',
    icon: '🦋',
    avoid: ['raw_cruciferous', 'soy_excess', 'processed', 'refined_carbs', 'alcohol'],
    prefer: ['selenium_rich', 'iodine_rich', 'lean_protein', 'zinc_rich', 'complex_carbs'],
    note: 'Avoid raw cabbage, broccoli, cauliflower. Cook cruciferous veg. Take thyroid meds on empty stomach.',
  },
  {
    id: 'hyperthyroid',
    label: 'Hyperthyroidism',
    category: 'thyroid',
    icon: '⚡',
    avoid: ['iodine_excess', 'caffeine_excess', 'spicy', 'alcohol'],
    prefer: ['calcium_rich', 'cruciferous', 'antioxidant', 'high_calorie_healthy'],
    note: 'Metabolism is high — needs more calories. Cruciferous vegs are okay here.',
  },

  // ── Category 4: Joints & Mobility ───────────────────────────────────────
  {
    id: 'arthritis',
    label: 'Arthritis / Joint Pain',
    category: 'joints',
    icon: '🦴',
    avoid: ['refined_carbs', 'sugar', 'fried', 'processed', 'red_meat_excess', 'alcohol'],
    prefer: ['anti_inflammatory', 'omega3', 'turmeric', 'calcium_rich', 'vitamin_d'],
    note: 'Include turmeric milk daily. Prefer swimming or yoga over impact exercise.',
  },
  {
    id: 'pcod',
    label: 'PCOD / PCOS',
    category: 'hormonal',
    icon: '🌸',
    avoid: ['high_gi', 'sugar', 'dairy_excess', 'refined_carbs', 'processed'],
    prefer: ['low_gi', 'anti_inflammatory', 'high_fiber', 'lean_protein', 'omega3', 'zinc_rich'],
    note: 'Strength training > cardio. Avoid skipping meals. Sleep is critical for hormones.',
  },
]

export const CONDITION_CATEGORIES = {
  digestive:   { label: 'Digestive & Stomach', color: 'orange' },
  blood_sugar: { label: 'Blood Sugar',          color: 'red'    },
  thyroid:     { label: 'Thyroid',              color: 'purple' },
  joints:      { label: 'Joints & Mobility',    color: 'blue'   },
  hormonal:    { label: 'Hormonal',             color: 'pink'   },
}
