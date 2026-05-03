from flask import Flask, render_template, request, jsonify
import os
import json
from groq import Groq

app = Flask(__name__)

# Load .env automatically during local development if python-dotenv is installed
try:
    from dotenv import load_dotenv
    load_dotenv()
except Exception:
    pass

# Route for index.html
@app.route('/')
def index():
    return render_template('index.html')
@app.route('/index.html')
def index_html():
    return render_template('index.html')

@app.route('/workout/single.html')
def workout_single_html():
    return render_template('workout_single.html')

@app.route('/workout/single')
def workout_single():
    return render_template('workout_single.html')

# Route for specific muscle exercises
@app.route('/workout/single/<muscle>')
def workout_muscle(muscle):
    return render_template('workout_muscle.html', muscle=muscle.capitalize())

@app.route('/workout/single/<muscle>.html')
def workout_muscle_html(muscle):
    return render_template('workout_muscle.html', muscle=muscle.capitalize())

# Route for individual exercise
@app.route('/workout/single/<muscle>/<int:index>')
def workout_exercise(muscle, index):
    return render_template('workout_exercise.html', muscle=muscle.capitalize(), index=index)

@app.route('/workout/single/<muscle>/<int:index>.html')
def workout_exercise_html(muscle, index):
    return render_template('workout_exercise.html', muscle=muscle.capitalize(), index=index)

# Dashboard, workout and diet pages
@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/dashboard.html')
def dashboard_html():
    return render_template('dashboard.html')

@app.route('/workout')
def workout():
    return render_template('workout.html')

@app.route('/diet')
def diet():
    return render_template('diet.html')


# Simple AI-like diet plan generator endpoint (mock AI)
@app.route('/api/diet/plan', methods=['POST'])
def diet_plan_api():
    data = request.get_json() or {}
    goal = data.get('goal', 'maintain')
    preference = data.get('preference', 'veg')
    meals_per_day = int(data.get('meals_per_day', 5))

    # Base meal templates depending on preference
    proteins = {
        'veg': ['Paneer', 'Tofu', 'Lentils', 'Chickpeas'],
        'nonveg': ['Chicken', 'Fish', 'Eggs', 'Turkey'],
        'eggitarian': ['Eggs', 'Greek Yogurt', 'Cottage Cheese']
    }

    carbs = ['Rice', 'Roti', 'Quinoa', 'Oats', 'Sweet Potato']
    veggies = ['Mixed Vegetables', 'Salad', 'Spinach', 'Broccoli']

    proto = proteins.get(preference, proteins['veg'])

    # Calorie emphasis by goal
    if goal == 'gain':
        portion_note = 'Larger portions, add healthy fats and snacks.'
    elif goal == 'loss':
        portion_note = 'Smaller portions, focus on lean protein and veggies.'
    else:
        portion_note = 'Balanced portions for maintenance.'

    # Build meal plan
    plan = []
    times = ['8:00 AM', '11:00 AM', '1:30 PM', '5:00 PM', '8:00 PM', '10:30 PM']
    for i in range(meals_per_day):
        meal_name = ['Breakfast', 'Snack', 'Lunch', 'Pre-Workout', 'Dinner', 'Bedtime'][i % 6]
        time = times[i % len(times)]
        protein = proto[i % len(proto)]
        carb = carbs[i % len(carbs)]
        veg = veggies[i % len(veggies)]
        desc = f"{carb} + {protein} + {veg}"
        plan.append({'meal': meal_name, 'time': time, 'desc': desc})

    result = {
        'goal': goal,
        'preference': preference,
        'meals_per_day': meals_per_day,
        'portion_note': portion_note,
        'plan': plan
    }

    return jsonify(result)


# AI-backed diet generation endpoint (uses Groq Cloud API key from environment)
@app.route('/api/diet/ai', methods=['POST'])
def diet_ai_api():
    data = request.get_json() or {}
    print('\n[DEBUG] /api/diet/ai called with payload:')
    print(data)
    text = data.get('text', '')
    goal = data.get('goal', 'maintain')
    preference = data.get('preference', 'veg')
    try:
        meals_per_day = int(data.get('meals_per_day', 5))
    except Exception:
        meals_per_day = 5
    meals_per_day = max(1, min(meals_per_day, 8))
    allergies = data.get('allergies', '')
    calories = data.get('calories', '')

    # Ensure API key is present
    api_key = os.environ.get('GROQ_API_KEY')
    if not api_key:
        return jsonify({'error': 'GROQ_API_KEY not set in environment. Add it to your .env or environment variables.'}), 400
    client = Groq(api_key=api_key)

    # Build a clear prompt asking for JSON-only output.
    prompt = f"""
You are a helpful nutrition assistant. Return ONLY valid JSON (no markdown, no explanations).

The user has selected these REQUIRED settings (do not change them):
- goal: "{goal}"
- preference: "{preference}"
- meals_per_day: {meals_per_day}
Constraints: allergies="{allergies}", calories="{calories}"

User notes (optional): "{text}"

Output schema (MUST follow exactly):
{{
  "goal": "{goal}",
  "preference": "{preference}",
  "meals_per_day": {meals_per_day},
  "portion_note": "short sentence",
  "plan": [
    {{
      "meal": "Breakfast",
      "time": "8:00 AM",
      "desc": "short concrete meal description"
    }}
  ]
}}

Rules:
- plan MUST be a list of length = meals_per_day.
- Meals must match preference (veg/nonveg/eggitarian).
- Keep ingredients familiar, practical, and concise.
"""

    try:
        response = client.chat.completions.create(
            model='llama3-70b-8192',
            messages=[
                {"role": "system", "content": "You are a nutrition assistant that returns only valid JSON."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.5,
            max_tokens=1024
        )
        content = response.choices[0].message.content.strip()

        print('\n[DEBUG] MODEL RAW >>>')
        try:
            print(repr(content))
        except Exception:
            print(content)

        # Attempt to extract JSON blob from response
        import re
        m = re.search(r"(\{[\s\S]*\})", content)
        json_text = m.group(1) if m else content

        parsed = json.loads(json_text)

        # Enforce/normalize user-selected settings even if the model drifts.
        parsed['goal'] = goal
        parsed['preference'] = preference
        parsed['meals_per_day'] = meals_per_day

        plan = parsed.get('plan')
        if not isinstance(plan, list):
            plan = []

        # Ensure plan has exactly meals_per_day items
        default_times = ['8:00 AM', '11:00 AM', '1:30 PM', '5:00 PM', '8:00 PM', '10:30 PM', '7:00 AM', '3:30 PM']
        default_names = ['Breakfast', 'Snack', 'Lunch', 'Snack', 'Dinner', 'Bedtime', 'Breakfast', 'Snack']

        # Truncate to requested size
        plan = plan[:meals_per_day]

        # Fill missing meals with placeholders to keep the UI stable
        while len(plan) < meals_per_day:
            idx = len(plan)
            plan.append({
                'meal': default_names[idx % len(default_names)],
                'time': default_times[idx % len(default_times)],
                'desc': 'Balanced meal (customize with your preferences)'
            })

        parsed['plan'] = plan
        return jsonify(parsed)
    except Exception as e:
        import traceback
        tb = traceback.format_exc()
        print('Error in /api/diet/ai:\n', tb)
        raw = content if 'content' in locals() else ''

        # Map common Groq API errors to friendlier responses
        err_text = str(e) if e is not None else ''
        lower = err_text.lower()

        if 'quota' in lower or '429' in lower or 'rate limit' in lower:
            user_msg = 'Groq quota exceeded. Check your Groq quota/billing or use the non-AI generator.'
            return jsonify({'error': user_msg, 'detail': err_text, 'raw_response': raw}), 429
        if 'invalid' in lower and 'api' in lower or '401' in lower or 'api key' in lower or 'permission' in lower:
            user_msg = 'Groq API key invalid or unauthorized. Please verify your GROQ_API_KEY.'
            return jsonify({'error': user_msg, 'detail': err_text, 'raw_response': raw}), 401

        # Fallback: return original error and traceback for debugging
        return jsonify({'error': err_text, 'traceback': tb, 'raw_response': raw}), 500

if __name__ == '__main__':
    app.run(debug=True)