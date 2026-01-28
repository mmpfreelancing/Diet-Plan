document.getElementById('dietForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Get values
  const age = parseFloat(document.getElementById('age').value);
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const gender = document.getElementById('gender').value;
  const activity = parseFloat(document.getElementById('activity').value);
  const goal = document.getElementById('goal').value;

  // 1. BMI Calculation
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);
  let bmiStatus = '';
  if (bmi < 18.5) bmiStatus = 'Underweight';
  else if (bmi < 25) bmiStatus = 'Healthy';
  else if (bmi < 30) bmiStatus = 'Overweight';
  else bmiStatus = 'Obese';

  // 2. BMR Calculation (Mifflin-St Jeor Equation)
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  // 3. TDEE (Total Daily Energy Expenditure)
  let tdee = bmr * activity;

  // Goal Adjustment
  let goalCalories = tdee;
  if (goal === 'loss') goalCalories -= 500;
  if (goal === 'gain') goalCalories += 500;

  // Update UI Stats
  document.getElementById('placeholder').style.display = 'none';
  const content = document.getElementById('content');
  content.style.display = 'block';
  content.classList.add('animate');

  document.getElementById('calVal').textContent = Math.round(goalCalories);
  document.getElementById('bmiVal').textContent = bmi.toFixed(1);
  document.getElementById('bmiStatus').textContent = bmiStatus;

  // Generate Meal Plan
  generateMealPlan(goal, goalCalories);
});

function generateMealPlan(goal, calories) {
  const mealList = document.getElementById('mealList');
  mealList.innerHTML = '';

  const plans = {
    loss: [
      { time: 'Breakfast', title: 'Oatmeal with Berries', desc: '1/2 cup dry oats, 1 cup water/milk, berries, 1 tbsp chia seeds.' },
      { time: 'Lunch', title: 'Grilled Chicken Salad', desc: 'Grilled chicken breast with mixed greens, avocado, and balsamic vinaigrette.' },
      { time: 'Snack', title: 'Greek Yogurt', desc: 'Protein-rich yogurt with a handful of almonds.' },
      { time: 'Dinner', title: 'Baked Salmon & Asparagus', desc: 'Oven-baked salmon with lemon, asparagus, and quinoa.' }
    ],
    maintain: [
      { time: 'Breakfast', title: 'Avocado Toast & Eggs', desc: '2 slices sourdough, 1 avocado, 2 poached eggs, red pepper flakes.' },
      { time: 'Lunch', title: 'Quinoa Buddha Bowl', desc: 'Quinoa, chickpeas, sweet potato, kale, and tahini dressing.' },
      { time: 'Snack', title: 'Apple & Peanut Butter', desc: 'Medium apple with 2 tbsp natural peanut butter.' },
      { time: 'Dinner', title: 'Stir-fry Tofu & Veggies', desc: 'Firm tofu stir-fried with broccoli, peppers, snap peas, and brown rice.' }
    ],
    gain: [
      { time: 'Breakfast', title: 'Protein Pancake Platter', desc: '3 protein pancakes, banana slices, maple syrup, and side of eggs.' },
      { time: 'Lunch', title: 'Beef & Rice Power Bowl', desc: 'Lean ground beef, 1.5 cups white rice, beans, and avocado.' },
      { time: 'Snack', title: 'Protein Shake & Nuts', desc: 'Shake with milk, banana, protein powder, and mixed nuts.' },
      { time: 'Dinner', title: 'Pasta Bolognese', desc: 'High-protein pasta with lean turkey/beef sauce and parmesan.' }
    ]
  };

  const selectedPlan = plans[goal] || plans.maintain;

  selectedPlan.forEach(meal => {
    const card = document.createElement('div');
    card.className = 'meal-card animate';
    card.innerHTML = `
      <div class="meal-time">${meal.time}</div>
      <div class="meal-content">
        <div class="meal-title">${meal.title}</div>
        <div class="meal-desc">${meal.desc}</div>
      </div>
    `;
    mealList.appendChild(card);
  });
}
