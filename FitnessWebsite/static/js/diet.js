const diets = {
  gain: [
    {meal:"Breakfast", time:"8:00 AM", desc:"Oats + Milk + Banana + Peanut Butter"},
    {meal:"Snack", time:"11:00 AM", desc:"Protein Shake + Almonds"},
    {meal:"Lunch", time:"1:30 PM", desc:"Rice + Paneer Curry + Mixed Veggies"},
    {meal:"Pre-Workout", time:"5:00 PM", desc:"Banana + Milk + Dates"},
    {meal:"Dinner", time:"8:00 PM", desc:"Roti + Dal + Paneer + Veggies"},
    {meal:"Bedtime", time:"10:30 PM", desc:"Glass of Milk + 2 Boiled Eggs"}
  ],
  loss: [
    {meal:"Breakfast", time:"8:00 AM", desc:"Oats + Green Tea + Fruits"},
    {meal:"Snack", time:"11:00 AM", desc:"Apple + Walnuts"},
    {meal:"Lunch", time:"1:30 PM", desc:"Brown Rice + Grilled Veggies + Dal"},
    {meal:"Pre-Workout", time:"5:00 PM", desc:"Banana"},
    {meal:"Dinner", time:"8:00 PM", desc:"Salad + Soup + Grilled Paneer"},
    {meal:"Bedtime", time:"10:30 PM", desc:"Warm Water + Light Snack"}
  ],
  maintain: [
    {meal:"Breakfast", time:"8:00 AM", desc:"Oats + Milk + Banana"},
    {meal:"Snack", time:"11:00 AM", desc:"Fruits + Nuts"},
    {meal:"Lunch", time:"1:30 PM", desc:"Rice + Dal + Veggies + Paneer"},
    {meal:"Pre-Workout", time:"5:00 PM", desc:"Banana + Milk"},
    {meal:"Dinner", time:"8:00 PM", desc:"Roti + Veggies + Paneer"},
    {meal:"Bedtime", time:"10:30 PM", desc:"Glass of Milk"}
  ]
};

// When a diet card is clicked, show a short questionnaire first
function showDiet(type){
  const dietDiv = document.getElementById('dietSection');
  dietDiv.innerHTML = `
    <div class="questionnaire">
      <button class="back-btn diet-back-btn" onclick="window.location.href='/dashboard'">
        <i class="fas fa-arrow-left"></i>
        Back to Dashboard
      </button>
      <h2>Personalize your ${type} plan</h2>
      <p>Please answer a few quick questions to generate your plan.</p>
      <form id="dietForm">
        <input type="hidden" name="goal" value="${type}">
        <label>Diet Preference:</label>
        <div class="preference-toggle">
          <input type="radio" id="pref-veg" name="preference" value="veg" checked>
          <label for="pref-veg">Vegetarian</label>
          <input type="radio" id="pref-nonveg" name="preference" value="nonveg">
          <label for="pref-nonveg">Non‑Veg</label>
          <input type="radio" id="pref-egg" name="preference" value="eggitarian">
          <label for="pref-egg">Eggitarian</label>
        </div>
        <label>Meals per day:</label>
        <div class="meals-toggle">
          <input type="radio" id="meals-3" name="meals_per_day" value="3">
          <label for="meals-3">3</label>
          <input type="radio" id="meals-4" name="meals_per_day" value="4">
          <label for="meals-4">4</label>
          <input type="radio" id="meals-5" name="meals_per_day" value="5" checked>
          <label for="meals-5">5</label>
          <input type="radio" id="meals-6" name="meals_per_day" value="6">
          <label for="meals-6">6</label>
        </div>
          <label style="margin-top:8px">Describe constraints or requests (optional):</label>
          <textarea name="text" placeholder="e.g., allergic to nuts, prefer low-carb, 1800 kcal" rows="3" style="width:100%;"></textarea>
          <label style="margin-top:6px"><input type="checkbox" name="use_ai" value="1"> Use AI for a tailored plan (may require API key)</label>
        <div style="margin-top:12px">
          <button type="submit" class="primary">Generate Plan</button>
        </div>
      </form>
      <div id="dietResult" style="margin-top:16px"></div>
    </div>
  `;

  document.getElementById('dietForm').addEventListener('submit', async function(e){
    e.preventDefault();
    const form = e.target;
    const data = {
      goal: form.goal.value,
      preference: form.preference.value,
      meals_per_day: form.meals_per_day.value,
      text: form.text ? form.text.value : ''
    };

    const resultDiv = document.getElementById('dietResult');
    resultDiv.innerHTML = '<div class="loading-state"><i class="fas fa-spinner"></i><p>Generating your personalized plan…</p></div>';

    try{
        // If user asked to use AI (checkbox) or provided free-text, call AI endpoint
        const useAI = (form.use_ai && form.use_ai.checked) || (data.text && data.text.length>0);
        const endpoint = useAI ? '/api/diet/ai' : '/api/diet/plan';
        const resp = await fetch(endpoint, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(data)
        });
        const json = await resp.json().catch(() => ({}));
        if(!resp.ok) {
          const msg = (json && (json.error || json.message)) ? (json.error || json.message) : 'Server error';
          throw new Error(msg);
        }
        if(json.error){
          throw new Error(json.error || 'AI error');
        }
        renderGeneratedPlan(json, resultDiv);
    }catch(err){
      // Keep the user on the same questionnaire UI; just show the error.
      // Previously we replaced the whole section with defaults which felt like a redirect.
      resultDiv.innerHTML = `
        <div style="background: rgba(245, 87, 108, 0.10); border: 1px solid rgba(245, 87, 108, 0.25); padding: 12px 14px; border-radius: 12px;">
          <p style="margin:0; color:#c0392b; font-weight:700;">Couldn’t generate an AI plan.</p>
          <p style="margin:6px 0 0 0; color:#666;">${(err && err.message) ? err.message : 'Please try again.'}</p>
           <p style="margin:8px 0 0 0; color:#666; font-size:0.95rem;">Tip: If you haven’t set <b>GROQ_API_KEY</b>, the AI option won’t work.</p>
        </div>
      `;
    }
  });
}

// Function to display meal plan for selected diet goal
function showDietPlan(dietType){
  const dietDiv = document.getElementById("dietSection");
  const meals = diets[dietType];
  const dietNames = {
    'gain': 'Weight Gain',
    'loss': 'Weight Loss', 
    'maintain': 'Weight Maintain'
  };
  
  dietDiv.innerHTML = `
    <div class="meals-container">
      <div class="meals-header">
        <button class="back-btn diet-back-btn" onclick="window.location.href='/dashboard'">
          <i class="fas fa-arrow-left"></i>
          Back to Dashboard
        </button>
        <h2>${dietNames[dietType]} Meal Plan</h2>
        <p>Follow this nutrition plan for optimal results</p>
      </div>
      
      <div class="meals-timeline">
        ${meals.map((meal, index) => `
          <div class="meal-card diet-meal-card">
            <div class="meal-time">
              <div class="time-icon">
                <i class="fas fa-clock"></i>
              </div>
              <span class="time-text">${meal.time}</span>
            </div>
            <div class="meal-content">
              <h3>${meal.meal}</h3>
              <p>${meal.desc}</p>
            </div>
            <div class="meal-number">
              ${index + 1}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderGeneratedPlan(json, container){
  const meals = json.plan || [];
  container.innerHTML = `
    <div class="meals-container">
      <div class="meals-header">
        <button class="back-btn diet-back-btn" onclick="window.location.href='/diet'">
          <i class="fas fa-arrow-left"></i>
          Back
        </button>
        <h2>${json.goal.charAt(0).toUpperCase() + json.goal.slice(1)} Plan (${json.preference})</h2>
        <p>${json.portion_note || ''}</p>
      </div>
      <div class="meals-timeline">
        ${meals.map((meal, index) => `
          <div class="meal-card diet-meal-card">
            <div class="meal-time">
              <div class="time-icon">
                <i class="fas fa-clock"></i>
              </div>
              <span class="time-text">${meal.time}</span>
            </div>
            <div class="meal-content">
              <h3>${meal.meal}</h3>
              <p>${meal.desc}</p>
            </div>
            <div class="meal-number">${index + 1}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}