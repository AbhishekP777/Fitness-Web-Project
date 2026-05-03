const muscleGroups = ["Chest", "Triceps", "Back", "Biceps", "Shoulder", "Leg"];

const muscleExercises = {
  Chest: [
    {name:"Chest Press", desc:"3 sets of 12 reps, focus on proper form", img:"/static/images/chest1.gif", steps:["Lie flat on bench with feet planted firmly. Grip barbell shoulder-width. Breathe in deeply.", "Lower barbell to chest slowly, elbows at 45 degrees. Inhale.", "Press barbell up explosively, arms fully extended. Exhale.", "Repeat for 12 reps, 3 sets. Rest 60-90 seconds between sets."]},
    {name:"Incline Dumbbell Press", desc:"4 sets of 10 reps, keep back straight", img:"/static/images/chest2.gif", steps:["Set bench to 30-45 degrees incline. Hold dumbbells at chest level. Breathe in.", "Press dumbbells up until arms are extended. Exhale.", "Lower slowly to starting position. Inhale.", "Complete 10 reps, 4 sets. Maintain straight back."]},
    {name:"Chest Fly", desc:"3 sets of 15 reps, slow controlled motion", img:"/static/images/chest3.gif", steps:["Lie on bench, hold dumbbells above chest, palms facing. Breathe in.", "Lower arms in arc motion until slight stretch. Inhale.", "Bring arms back up, squeezing chest. Exhale.", "15 reps, 3 sets. Control the motion."]},
    {name:"Push Ups", desc:"4 sets of 20 reps, full range of motion", img:"/static/images/chest4.gif", steps:["Start in plank position, hands shoulder-width. Breathe in.", "Lower body until chest nearly touches ground. Inhale.", "Push up to starting position. Exhale.", "20 reps, 4 sets. Keep body straight."]},
    {name:"Cable Crossover", desc:"3 sets of 12 reps, squeeze at peak", img:"/static/images/chest5.gif", steps:["Stand between cable machines, arms extended. Breathe in.", "Pull handles together in front, crossing slightly. Exhale.", "Slowly return to start. Inhale.", "12 reps, 3 sets. Squeeze chest at peak."]},
    {name:"Dips", desc:"4 sets of 10 reps, lean torso slightly forward", img:"/static/images/chest6.gif", steps:["Grip parallel bars, body suspended. Breathe in.", "Lower body by bending elbows. Inhale.", "Push up until arms straight. Exhale.", "10 reps, 4 sets. Lean forward slightly."]},
    {name:"Incline Push Ups", desc:"3 sets of 15 reps, focus on contraction", img:"/static/images/chest7.gif", steps:["Place hands on elevated surface, feet back. Breathe in.", "Lower chest to surface. Inhale.", "Push up, contracting chest. Exhale.", "15 reps, 3 sets. Focus on upper chest."]}
  ],
  Back: [
    {name:"Pull Ups", desc:"3 sets of 10 reps, slow motion", img:"/static/images/back1.gif", steps:["Hang from bar with overhand grip. Breathe in.", "Pull body up until chin over bar. Exhale.", "Lower slowly to start. Inhale.", "10 reps, 3 sets. Slow motion."]},
    {name:"Lat Pulldown", desc:"4 sets of 12 reps, control motion", img:"/static/images/back2.gif", steps:["Sit at machine, grip bar wide. Breathe in.", "Pull bar to chest, squeeze shoulder blades. Exhale.", "Slowly release. Inhale.", "12 reps, 4 sets. Control motion."]},
    {name:"Deadlift", desc:"3 sets of 8 reps, maintain form", img:"/static/images/back3.gif", steps:["Stand with bar over feet. Grip bar. Breathe in.", "Lift bar by extending hips and knees. Exhale.", "Lower bar with control. Inhale.", "8 reps, 3 sets. Keep back straight."]},
    {name:"Seated Row", desc:"4 sets of 12 reps, squeeze back muscles", img:"/static/images/back4.gif", steps:["Sit at row machine, grip handles. Breathe in.", "Pull handles to torso, squeeze back. Exhale.", "Extend arms slowly. Inhale.", "12 reps, 4 sets. Focus on squeeze."]},
    {name:"Bent Over Row", desc:"3 sets of 10 reps, keep back straight", img:"/static/images/back5.gif", steps:["Bend at hips, grip barbell. Breathe in.", "Pull bar to lower chest. Exhale.", "Lower bar. Inhale.", "10 reps, 3 sets. Straight back."]},
    {name:"Reverse Fly", desc:"3 sets of 15 reps, slow and controlled", img:"/static/images/back6.gif", steps:["Bend forward, hold dumbbells. Breathe in.", "Raise arms out to sides. Exhale.", "Lower slowly. Inhale.", "15 reps, 3 sets. Controlled."]},
    {name:"Hyperextensions", desc:"3 sets of 12 reps, focus on lower back", img:"/static/images/back7.gif", steps:["Lie face down on hyperextension bench. Breathe in.", "Raise upper body. Exhale.", "Lower slowly. Inhale.", "12 reps, 3 sets. Focus lower back."]}
  ],
  Biceps: [
    {name:"Barbell Curl", desc:"3 sets of 12 reps, keep elbows still", img:"/static/images/biceps1.gif", steps:["Stand with barbell, palms up. Breathe in.", "Curl bar to shoulders. Exhale.", "Lower slowly. Inhale.", "12 reps, 3 sets. Elbows still."]},
    {name:"Dumbbell Curl", desc:"4 sets of 10 reps, slow motion", img:"/static/images/biceps2.gif", steps:["Hold dumbbells, palms forward. Breathe in.", "Curl up. Exhale.", "Lower slow. Inhale.", "10 reps, 4 sets. Slow."]},
    {name:"Hammer Curl", desc:"3 sets of 12 reps, neutral grip", img:"/static/images/biceps3.gif", steps:["Hold dumbbells, neutral grip. Breathe in.", "Curl up. Exhale.", "Lower. Inhale.", "12 reps, 3 sets. Neutral."]},
    {name:"Concentration Curl", desc:"4 sets of 10 reps, focus on squeeze", img:"/static/images/biceps4.gif", steps:["Sit, hold dumbbell. Breathe in.", "Curl to shoulder. Exhale.", "Lower. Inhale.", "10 reps, 4 sets. Squeeze."]},
    {name:"Cable Curl", desc:"3 sets of 15 reps, constant tension", img:"/static/images/biceps5.gif", steps:["Grip cable bar. Breathe in.", "Curl up. Exhale.", "Lower with tension. Inhale.", "15 reps, 3 sets."]},
    {name:"Preacher Curl", desc:"4 sets of 10 reps, controlled motion", img:"/static/images/biceps6.gif", steps:["Sit at preacher bench. Breathe in.", "Curl bar. Exhale.", "Lower controlled. Inhale.", "10 reps, 4 sets."]},
    {name:"Incline Dumbbell Curl", desc:"3 sets of 12 reps, full stretch", img:"/static/images/biceps7.gif", steps:["Lie incline, hold dumbbells. Breathe in.", "Curl up. Exhale.", "Full stretch down. Inhale.", "12 reps, 3 sets."]}
  ],
  Triceps: [
    {name:"Triceps Pushdown", desc:"3 sets of 12 reps, squeeze at bottom", img:"/static/images/triceps1.gif", steps:["Stand at cable machine, grip bar. Breathe in.", "Push bar down until arms straight. Exhale.", "Slowly release. Inhale.", "12 reps, 3 sets. Squeeze at bottom."]},
    {name:"Overhead Dumbbell Extension", desc:"4 sets of 10 reps, slow motion", img:"/static/images/triceps2.gif", steps:["Hold dumbbell overhead. Breathe in.", "Lower behind head. Inhale.", "Extend arms up. Exhale.", "10 reps, 4 sets. Slow motion."]},
    {name:"Dips", desc:"3 sets of 15 reps, body straight", img:"/static/images/triceps3.gif", steps:["Grip bars, body suspended. Breathe in.", "Lower by bending elbows. Inhale.", "Push up. Exhale.", "15 reps, 3 sets. Straight body."]},
    {name:"Close Grip Bench Press", desc:"4 sets of 10 reps, elbows in", img:"/static/images/triceps4.webp", steps:["Lie on bench, close grip. Breathe in.", "Lower bar to chest. Inhale.", "Press up. Exhale.", "10 reps, 4 sets. Elbows in."]},
    {name:"Kickbacks", desc:"3 sets of 12 reps, controlled", img:"/static/images/triceps5.gif", steps:["Bend forward, hold dumbbell. Breathe in.", "Extend arm back. Exhale.", "Lower slowly. Inhale.", "12 reps, 3 sets. Controlled."]},
    {name:"Skull Crushers", desc:"4 sets of 10 reps, maintain elbow position", img:"/static/images/triceps6.gif", steps:["Lie on bench, hold barbell. Breathe in.", "Lower to forehead. Inhale.", "Extend arms. Exhale.", "10 reps, 4 sets. Elbows fixed."]},
    {name:"Rope Pushdowns", desc:"3 sets of 15 reps, slow squeeze", img:"/static/images/triceps7.gif", steps:["Grip rope at cable machine. Breathe in.", "Push down, spread rope. Exhale.", "Slowly up. Inhale.", "15 reps, 3 sets. Slow squeeze."]}
  ],
  Shoulder: [
    {name:"Overhead Press", desc:"3 sets of 12 reps, keep core tight", img:"/static/images/shoulder1.gif", steps:["Stand with barbell at shoulders. Breathe in.", "Press overhead. Exhale.", "Lower to shoulders. Inhale.", "12 reps, 3 sets. Tight core."]},
    {name:"Lateral Raises", desc:"4 sets of 12 reps, slow motion", img:"/static/images/shoulder2.gif", steps:["Hold dumbbells at sides. Breathe in.", "Raise arms out. Exhale.", "Lower slow. Inhale.", "12 reps, 4 sets. Slow."]},
    {name:"Front Raises", desc:"3 sets of 10 reps, control movement", img:"/static/images/shoulder3.gif", steps:["Hold dumbbells front. Breathe in.", "Raise arms forward. Exhale.", "Lower controlled. Inhale.", "10 reps, 3 sets."]},
    {name:"Rear Delt Fly", desc:"4 sets of 12 reps, focus on squeeze", img:"/static/images/shoulder4.gif", steps:["Bend forward, hold dumbbells. Breathe in.", "Raise arms back. Exhale.", "Lower. Inhale.", "12 reps, 4 sets. Squeeze."]},
    {name:"Arnold Press", desc:"3 sets of 10 reps, full range motion", img:"/static/images/shoulder5.gif", steps:["Hold dumbbells at shoulders, palms in. Breathe in.", "Press up, rotate palms out. Exhale.", "Lower, rotate back. Inhale.", "10 reps, 3 sets."]},
    {name:"Shrugs", desc:"4 sets of 15 reps, squeeze traps", img:"/static/images/shoulder6.gif", steps:["Hold dumbbells at sides. Breathe in.", "Shrug shoulders up. Exhale.", "Lower. Inhale.", "15 reps, 4 sets. Squeeze traps."]},
    {name:"Upright Row", desc:"3 sets of 12 reps, elbows high", img:"/static/images/shoulder7.gif", steps:["Hold barbell front. Breathe in.", "Pull up to chin, elbows high. Exhale.", "Lower. Inhale.", "12 reps, 3 sets."]}
  ],
  Leg: [
    {name:"Squats", desc:"4 sets of 12 reps, keep back straight", img:"/static/images/leg1.gif", steps:["Stand with feet shoulder-width, bar on shoulders. Breathe in.", "Lower by bending knees. Inhale.", "Stand up. Exhale.", "12 reps, 4 sets. Straight back."]},
    {name:"Lunges", desc:"3 sets of 10 reps each leg, slow motion", img:"/static/images/leg2.gif", steps:["Step forward, lower back knee. Breathe in.", "Push back to start. Exhale.", "Alternate legs. Inhale.", "10 reps each, 3 sets. Slow."]},
    {name:"Leg Press", desc:"4 sets of 12 reps, controlled movement", img:"/static/images/leg3.gif", steps:["Sit in machine, feet on plate. Breathe in.", "Push plate away. Exhale.", "Bend knees to return. Inhale.", "12 reps, 4 sets. Controlled."]},
    {name:"Leg Curl", desc:"3 sets of 15 reps, focus on contraction", img:"/static/images/leg4.gif", steps:["Lie prone, hook ankles. Breathe in.", "Curl legs up. Exhale.", "Lower. Inhale.", "15 reps, 3 sets. Contract hamstrings."]},
    {name:"Leg Extension", desc:"4 sets of 12 reps, squeeze at top", img:"/static/images/leg5.gif", steps:["Sit in machine, pads on shins. Breathe in.", "Extend legs. Exhale.", "Lower. Inhale.", "12 reps, 4 sets. Squeeze quads."]},
    {name:"Calf Raises", desc:"3 sets of 20 reps, slow motion", img:"/static/images/leg6.gif", steps:["Stand, rise on toes. Breathe in.", "Lower heels. Exhale.", "Repeat. Inhale.", "20 reps, 3 sets. Slow."]},
    {name:"Glute Bridge", desc:"4 sets of 12 reps, hold at top", img:"/static/images/leg7.gif", steps:["Lie on back, knees bent. Breathe in.", "Lift hips. Exhale.", "Hold, lower. Inhale.", "12 reps, 4 sets. Hold at top."]}
  ]
};

// Function to show muscle group categories
function showMuscle(plan){
  const muscleDiv = document.getElementById("muscleSection");
  muscleDiv.innerHTML = `
    <div class="muscle-categories">
      <div class="categories-header">
        <h2>Choose Your Target Muscle Group</h2>
        <p>Select a muscle group to see specific exercises</p>
      </div>
      <div class="category-grid">
        <button class="category-btn" onclick="showExercises('Chest')">
          <div class="category-icon">
            <i class="fas fa-heart"></i>
          </div>
          <h3>Chest</h3>
          <p>Build a stronger chest</p>
        </button>
        
        <button class="category-btn" onclick="showExercises('Triceps')">
          <div class="category-icon">
            <i class="fas fa-dumbbell"></i>
          </div>
          <h3>Triceps</h3>
          <p>Strengthen your arms</p>
        </button>
        
        <button class="category-btn" onclick="showExercises('Back')">
          <div class="category-icon">
            <i class="fas fa-user"></i>
          </div>
          <h3>Back</h3>
          <p>Build a strong back</p>
        </button>
        
        <button class="category-btn" onclick="showExercises('Biceps')">
          <div class="category-icon">
            <i class="fas fa-hand-rock"></i>
          </div>
          <h3>Biceps</h3>
          <p>Flex those muscles</p>
        </button>
        
        <button class="category-btn" onclick="showExercises('Shoulder')">
          <div class="category-icon">
            <i class="fas fa-weight-hanging"></i>
          </div>
          <h3>Shoulders</h3>
          <p>Broad shoulders ahead</p>
        </button>
        
        <button class="category-btn" onclick="showExercises('Leg')">
          <div class="category-icon">
            <i class="fas fa-running"></i>
          </div>
          <h3>Legs</h3>
          <p>Strong foundation</p>
        </button>
      </div>
      <div class="back-to-options">
        <button class="back-btn" onclick="showMuscle('singleMuscle')">
          <i class="fas fa-arrow-left"></i>
          Back to Options
        </button>
      </div>
    </div>
  `;
}

// Function to display exercises for selected muscle group
function showExercises(muscleGroup){
  const muscleDiv = document.getElementById("muscleSection");
  const exercises = muscleExercises[muscleGroup];

  muscleDiv.innerHTML = `
    <div class="exercises-container">
      <div class="exercises-header">
        <button class="back-btn" onclick="showMuscle('singleMuscle')">
          <i class="fas fa-arrow-left"></i>
          Back to Categories
        </button>
        <h2>${muscleGroup} Exercises</h2>
        <p>Complete these exercises for maximum results</p>
      </div>

      <div class="exercises-grid">
        ${exercises.map((exercise, index) => `
          <div class="exercise-card" onclick="window.location.href='/workout/single/${muscleGroup.toLowerCase()}/${index}'">
            <div class="exercise-image">
              <img src="${exercise.img}" alt="${exercise.name}" loading="lazy">
            </div>
            <div class="exercise-content">
              <h3>${exercise.name}</h3>
              <p>${exercise.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Function to show exercise modal
function showExerciseModal(muscleGroup, index){
  const exercise = muscleExercises[muscleGroup][index];
  const modal = document.getElementById("exerciseModal");
  const modalBody = document.getElementById("modalBody");

  modalBody.innerHTML = `
    <div class="modal-exercise">
      <div class="modal-image">
        <img src="${exercise.img}" alt="${exercise.name}">
      </div>
      <div class="modal-details">
        <h2>${exercise.name}</h2>
        <p class="desc">${exercise.desc}</p>
        <h3>Steps:</h3>
        <ol>
          ${exercise.steps.map(step => `<li>${step}</li>`).join('')}
        </ol>
        <div class="modal-tools">
          <button onclick="openStopwatch(this)" class="tool-btn">
            <i class="fas fa-stopwatch"></i> Stopwatch
          </button>
          <button onclick="startTimer(this)" class="tool-btn">
            <i class="fas fa-clock"></i> Timer
          </button>
        </div>
        <div id="stopwatchContainer" style="display:none;">
          <h4>Set Time (minutes):</h4>
          <input type="number" id="stopwatchInput" min="1" value="5">
          <button onclick="startStopwatch()">Start</button>
          <button onclick="stopStopwatch()">Stop</button>
          <button onclick="pauseStopwatch()">Pause</button>
          <button onclick="resumeStopwatch()">Resume</button>
          <button onclick="restartStopwatch()">Restart</button>
          <div id="stopwatchDisplay">00:00</div>
        </div>
        <div id="timerContainer" style="display:none;">
          <div id="timerDisplay">00:00:00</div>
          <button onclick="stopTimer()">Stop Timer</button>
          <button onclick="restartTimer()">Restart Timer</button>
        </div>
      </div>
    </div>
  `;

  modal.style.display = "block";
}

// Function to close modal
function closeModal(){
  document.getElementById("exerciseModal").style.display = "none";
  stopTimer(); // Stop timer if running
}

// Stopwatch variables
let stopwatchStartTime = 0;
let stopwatchDuration = 0;
let stopwatchRunning = false;
let stopwatchAnimationId;

// Timer variables
let timerStartTime = 0;
let timerElapsed = 0;
let timerRunning = false;
let timerAnimationId;

// Functions are now always visible, no need to open/close

// Function to start stopwatch
function startStopwatch(){
  if (!stopwatchRunning) {
    const minutes = parseInt(document.getElementById("stopwatchInput").value) || 5;
    stopwatchDuration = minutes * 60 * 1000; // in milliseconds
    stopwatchStartTime = Date.now();
    stopwatchRunning = true;
    document.getElementById("animatedWatch").style.display = "block";
    updateStopwatch();
  }
}

// Function to stop stopwatch
function stopStopwatch(){
  stopwatchRunning = false;
  if (stopwatchAnimationId) {
    cancelAnimationFrame(stopwatchAnimationId);
  }
  document.getElementById("animatedWatch").style.display = "none";
}

// Function to pause stopwatch
function pauseStopwatch(){
  stopwatchRunning = false;
  if (stopwatchAnimationId) {
    cancelAnimationFrame(stopwatchAnimationId);
  }
}

// Function to resume stopwatch
function resumeStopwatch(){
  if (!stopwatchRunning && stopwatchDuration > 0) {
    stopwatchStartTime = Date.now() - (stopwatchDuration - (Date.now() - stopwatchStartTime));
    stopwatchRunning = true;
    document.getElementById("animatedWatch").style.display = "block";
    updateStopwatch();
  }
}

// Function to restart stopwatch
function restartStopwatch(){
  stopStopwatch();
  const minutes = parseInt(document.getElementById("stopwatchInput").value) || 5;
  stopwatchDuration = minutes * 60 * 1000;
  document.getElementById("stopwatchDisplay").textContent = `${minutes.toString().padStart(2, '0')}:00`;
}

// Function to play beep sound
function playBeep() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
  oscillator.type = 'square';

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

// Function to update stopwatch display
function updateStopwatch(){
  if (stopwatchRunning) {
    const elapsed = Date.now() - stopwatchStartTime;
    const remaining = Math.max(0, stopwatchDuration - elapsed);
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    document.getElementById("stopwatchDisplay").textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    if (remaining > 0) {
      stopwatchAnimationId = requestAnimationFrame(updateStopwatch);
    } else {
      stopwatchRunning = false;
      document.getElementById("animatedWatch").style.display = "none";
      playBeep();
      alert("Time's up! Rest or move to next set.");
    }
  }
}

// Function to start timer
function startTimer(){
  if (!timerRunning) {
    timerStartTime = Date.now() - timerElapsed;
    timerRunning = true;
    updateTimer();
  }
}

// Function to stop timer
function stopTimer(){
  timerRunning = false;
  if (timerAnimationId) {
    cancelAnimationFrame(timerAnimationId);
  }
}

// Function to resume timer
function resumeTimer(){
  if (!timerRunning) {
    timerStartTime = Date.now() - timerElapsed;
    timerRunning = true;
    updateTimer();
  }
}

// Function to restart timer
function restartTimer(){
  stopTimer();
  timerElapsed = 0;
  document.getElementById("timerDisplay").textContent = "00:00:00";
}

// Function to update timer display
function updateTimer(){
  if (timerRunning) {
    timerElapsed = Date.now() - timerStartTime;
    const hours = Math.floor(timerElapsed / 3600000);
    const minutes = Math.floor((timerElapsed % 3600000) / 60000);
    const seconds = Math.floor((timerElapsed % 60000) / 1000);
    document.getElementById("timerDisplay").textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    timerAnimationId = requestAnimationFrame(updateTimer);
  }
}

// Function to load exercise page
function loadExercisePage(muscle, index){
  const exercise = muscleExercises[muscle][index];
  const contentDiv = document.getElementById("exerciseContent");

  contentDiv.innerHTML = `
    <div class="modern-exercise-page">
      <div class="exercise-header">
        <h1 class="exercise-title">${exercise.name}</h1>
        <p class="exercise-desc">${exercise.desc}</p>
      </div>
      <div class="exercise-content-grid">
        <div class="exercise-image-section">
          <div class="exercise-image-container">
            <img src="${exercise.img}" alt="${exercise.name}" class="exercise-gif">
          </div>
        </div>
        <div class="exercise-steps-section">
          <div class="steps-card">
            <h2>Steps:</h2>
            <ol class="steps-list">
              ${exercise.steps.map(step => `<li class="step-item">${step}</li>`).join('')}
            </ol>
          </div>
        </div>
      </div>
      <div class="tools-section">
        <div class="tool-card stopwatch-card">
          <div class="tool-header">
            <i class="fas fa-stopwatch tool-icon"></i>
            <h3>Stopwatch</h3>
          </div>
          <div class="tool-controls">
            <div class="input-group">
              <label for="stopwatchInput">Minutes:</label>
              <input type="number" id="stopwatchInput" min="1" value="5">
            </div>
            <div class="button-group">
              <button onclick="startStopwatch()" class="btn-primary">Start</button>
              <button onclick="stopStopwatch()" class="btn-secondary">Stop</button>
              <button onclick="pauseStopwatch()" class="btn-warning">Pause</button>
              <button onclick="resumeStopwatch()" class="btn-success">Resume</button>
              <button onclick="restartStopwatch()" class="btn-danger">Restart</button>
            </div>
            <div id="stopwatchDisplay" class="display-large">00:00</div>
          </div>
        </div>
        <div class="tool-card timer-card">
          <div class="tool-header">
            <i class="fas fa-clock tool-icon"></i>
            <h3>Timer</h3>
          </div>
          <div class="tool-controls">
            <div class="button-group">
              <button onclick="startTimer()" class="btn-primary">Start</button>
              <button onclick="stopTimer()" class="btn-secondary">Stop</button>
              <button onclick="resumeTimer()" class="btn-success">Resume</button>
              <button onclick="restartTimer()" class="btn-danger">Restart</button>
            </div>
            <div id="timerDisplay" class="display-large">00:00:00</div>
          </div>
        </div>
      </div>
    </div>
    <div id="animatedWatch" class="animated-watch" style="display:none;">
      <div class="watch-face">
        <div class="watch-hand"></div>
      </div>
    </div>
  `;
}