# Self Build Diet — Illness-Aware Fitness & Diet Planner

> A free, open-source React web app that generates personalized diet plans, daily routines, yoga, and exercise recommendations — with full awareness of your health conditions.

---

## What Is Self Build Diet?

Most fitness apps treat every user the same. They give you a calorie target and a generic meal plan without asking whether you have IBS, diabetes, thyroid issues, joint pain, or PCOS.

**Self Build Diet is different.** Before generating your plan, it asks about your health conditions and then applies condition-specific filters, food restrictions, and exercise modifications so your plan is actually safe and useful *for your body*.

---

## Features (Phase 1 MVP)

### Onboarding Flow (4 steps)
1. **Goal Selection** — Lose Weight / Gain Weight / Stay Fit
2. **Basic Info** — Name, age, gender, height, weight, activity level, diet preference
3. **Health Conditions** — Multi-select from 9 conditions across 5 categories
4. **Summary** — Review BMI, calorie targets, macros before plan is generated

### Dashboard (4 tabs)
- **Overview** — BMI, BMR, TDEE, target calories, macro split, health condition notes
- **Routine** — Time-based daily schedule (6 AM to 10:30 PM) with expandable meal details
- **Meals** — Full day meal plan with ingredients, calories, macros, and condition tags
- **Fitness** — Yoga poses (condition-specific) + exercise plan (goal + condition aware)

### Core Logic
- BMR via Mifflin-St Jeor formula
- TDEE via activity multipliers
- Calorie deficit/surplus adjusted for conditions (smaller deficit for hypothyroid, etc.)
- Macro split adjusted for diabetes, PCOD, digestive issues
- Meal database tagged and filtered by condition avoid/prefer tags
- Yoga and exercise plans modified based on conditions

### No Backend Required
- All data stored in `localStorage`
- No login, no signup, no tracking
- Works offline after first load

---

## Health Conditions Supported (Phase 1)

| Condition | Category | Key Plan Adjustments |
|---|---|---|
| IBS / Irritable Bowel | Digestive | Easy-digest meals, avoid spicy/raw, Vajrasana yoga |
| Acidity / GERD | Digestive | Alkaline foods, no citrus/fried, small frequent meals |
| Constipation | Digestive | High fiber, warm water, spinal twist yoga |
| Type 2 Diabetes | Blood Sugar | Low GI foods, high protein, post-meal walk |
| Pre-Diabetes | Blood Sugar | Low GI diet, complex carbs, daily brisk walking |
| Hypothyroidism | Thyroid | Avoid raw cruciferous, selenium-rich foods, Sarvangasana |
| Hyperthyroidism | Thyroid | Higher calorie target, cruciferous OK, less iodine |
| Arthritis / Joint Pain | Joints | Anti-inflammatory diet, omega-3, swimming over running |
| PCOS / PCOD | Hormonal | Low GI, strength training over cardio, anti-inflammatory |

---

## How the Calculation Engine Works

### BMR (Mifflin-St Jeor)
```
Male:   BMR = (10 × kg) + (6.25 × cm) − (5 × age) + 5
Female: BMR = (10 × kg) + (6.25 × cm) − (5 × age) − 161
```

### TDEE
```
TDEE = BMR × Activity Multiplier
  Sedentary    × 1.2
  Light        × 1.375
  Moderate     × 1.55
  Very Active  × 1.725
  Athlete      × 1.9
```

### Target Calories (condition-aware)
```
Lose weight:    TDEE − 400 kcal  (−250 if hypothyroid)
Gain weight:    TDEE + 400 kcal  (+250 if digestive issue, +600 if hyperthyroid)
Maintain:       TDEE
```

### Macro Split (condition-aware)
```
Diabetes / PCOS:    Protein 30% / Carbs 40% / Fat 30%
Lose weight:        Protein 35% / Carbs 40% / Fat 25%
Gain + Digestive:   Protein 25% / Carbs 55% / Fat 20%
Gain (general):     Protein 30% / Carbs 50% / Fat 20%
Maintain:           Protein 25% / Carbs 50% / Fat 25%
```

### Meal Selection (tag-based filtering)
Each meal has `food_tags`. Conditions define `avoid` and `prefer` tag lists.
Meals with avoided tags are eliminated. Meals with preferred tags score higher.
The highest-scoring available meal for each time slot is selected.

**Example — Gain weight + IBS:**
- Avoids: spicy, fried, raw_salad, carbonated
- Prefers: easy_digest, cooked_veg, probiotic
- Result: Khichdi, Banana Smoothie, Curd Rice selected over heavy curries

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Styling | Tailwind CSS v3 |
| State | React useState + localStorage |
| Data | Static JS files (no API) |
| Deploy | Netlify / Vercel / GitHub Pages |

---

## Project Structure

```
src/
├── data/
│   ├── conditions.js     # 9 conditions with avoid/prefer food tags
│   ├── meals.js          # 20+ meals with calories, macros, recipes, tags
│   └── yoga.js           # Yoga poses + exercise plans per goal/condition
│
├── utils/
│   ├── calculator.js     # BMR, TDEE, target calories, BMI, macros
│   └── planGenerator.js  # Assembles full plan from user profile
│
├── components/
│   ├── onboarding/
│   │   ├── GoalStep.jsx        # Step 1: Goal selection UI
│   │   ├── BasicInfoStep.jsx   # Step 2: Personal info form with validation
│   │   ├── ConditionStep.jsx   # Step 3: Health condition multi-select
│   │   └── SummaryStep.jsx     # Step 4: Review BMI, calories, macros
│   │
│   ├── dashboard/
│   │   ├── Dashboard.jsx       # Main shell with bottom nav + reset
│   │   ├── StatsCard.jsx       # BMI, calories, macros overview
│   │   ├── DailyRoutine.jsx    # Time-based schedule with meal expand
│   │   ├── MealPlan.jsx        # Meal cards with ingredients
│   │   ├── YogaExercise.jsx    # Yoga + exercise tabs
│   │   └── HealthNotes.jsx     # Condition tips and avoid lists
│   │
│   └── shared/
│       └── UI.jsx              # Card, Badge, ProgressBar, InfoRow
│
├── App.jsx     # Onboarding ↔ Dashboard routing + localStorage save/load
├── main.jsx    # React root
└── index.css   # Tailwind directives
```

---

## Getting Started

### Prerequisites
- Node.js v18 or higher
- npm

### Install & Run
```bash
git clone https://github.com/YOUR_USERNAME/self-build-diet.git
cd self-build-diet
npm install
npm run dev
```

Opens at `http://localhost:5173`.

### Build for Production
```bash
npm run build
# output in dist/
```

---

## Deployment (Free)

### Netlify (Easiest)
1. Push to GitHub
2. netlify.com → New Site → Import from Git → select repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy — live at `https://your-site.netlify.app`

### Vercel
```bash
npm i -g vercel
vercel
```

### GitHub Pages
```bash
npm install -D gh-pages
```

Add to `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Add to `vite.config.js`:
```js
base: '/your-repo-name/'
```

Then:
```bash
npm run deploy
```

---

## Adding More Conditions

Open `src/data/conditions.js` and add to the `CONDITIONS` array:

```js
{
  id: 'hypertension',
  label: 'High Blood Pressure',
  category: 'cardiovascular',
  icon: '❤️',
  avoid: ['salty', 'processed', 'fried', 'caffeine_excess', 'alcohol'],
  prefer: ['low_sodium', 'high_fiber', 'omega3', 'potassium_rich'],
  note: 'Limit salt to 2g/day. DASH diet approach. Avoid processed foods.',
}
```

Also add the category key to `CONDITION_CATEGORIES` and tag relevant meals.

---

## Adding More Meals

Open `src/data/meals.js` and add to the `MEALS` array:

```js
{
  id: 'b8',
  name: 'Ragi Porridge',
  time: 'breakfast',      // breakfast | lunch | dinner | snack
  calories: 280,
  protein: 7,
  carbs: 55,
  fat: 3,
  diet: ['veg', 'vegan'],
  goal: ['lose_weight', 'maintain'],
  food_tags: ['high_fiber', 'complex_carbs', 'calcium_rich', 'low_gi'],
  description: 'Finger millet porridge — rich in calcium and iron.',
  recipe: ['1 cup ragi flour', '2 cups water', 'Jaggery', 'Cardamom'],
}
```

**Available food_tags:**
`easy_digest`, `low_gi`, `high_gi`, `high_fiber`, `lean_protein`, `complex_carbs`,
`anti_inflammatory`, `probiotic`, `omega3`, `calcium_rich`, `selenium_rich`,
`iodine_rich`, `zinc_rich`, `antioxidant`, `low_fat`, `high_calorie_healthy`,
`cooked_veg`, `low_acid`, `alkaline`, `fruits`, `turmeric`, `vitamin_d`

---

## Comparison With Other Apps

| Feature | MyFitnessPal | Healthify Me | Noom | Self Build Diet |
|---|---|---|---|---|
| Illness-aware diet | No | No | No | Yes |
| Condition-specific yoga | No | No | No | Yes |
| Exercise modified for conditions | No | No | No | Yes |
| Free with no login required | No | Limited | No | Yes |
| Indian meal database | No | Yes | No | Yes |
| Time-based daily routine | No | Partial | No | Yes |
| Open source | No | No | No | Yes |
| Works offline | No | No | No | Yes |
| No ads / no tracking | No | No | No | Yes |

---

## Roadmap

### Phase 2
- [ ] 15+ conditions (hypertension, anemia, celiac, lactose intolerance)
- [ ] Yoga video links (YouTube embed)
- [ ] Progress tracker (weight log + chart)
- [ ] Meal swap / regenerate single meal
- [ ] Water intake reminder

### Phase 3
- [ ] Backend (Firebase/Supabase) for cross-device sync
- [ ] Optional user accounts
- [ ] AI-powered suggestions (OpenAI API layer)
- [ ] Hindi / regional language support

### Phase 4
- [ ] PWA (installable on phone)
- [ ] Dietitian-reviewed premium plans
- [ ] Wearable data integration

---

## Disclaimer

Self Build Diet is not a medical application. Everything provided is general wellness information only — not medical advice. Consult a qualified doctor or registered dietitian before making significant changes to your diet or exercise routine, especially with a diagnosed medical condition.

---

## License

MIT — free to use, fork, and build upon.

---

*"The only free fitness app that asks how your body actually is before telling you what to eat."*
