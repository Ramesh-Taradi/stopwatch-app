
// Stopwatch logic
let startTime = 0, elapsed = 0, timerInterval = null, running = false, laps = [];

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsDiv = document.getElementById('laps');

function formatTime(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return (
    (h < 10 ? "0" : "") + h + ":" +
    (m < 10 ? "0" : "") + m + ":" +
    (s < 10 ? "0" : "") + s + "." +
    (cs < 10 ? "0" : "") + cs
  );
}

function updateDisplay() {
  display.textContent = formatTime(elapsed + (running ? Date.now() - startTime : 0));
}

function start() {
  if (!running) {
    startTime = Date.now() - elapsed;
    timerInterval = setInterval(updateDisplay, 20);
    running = true;
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    resetBtn.disabled = false;
    lapBtn.disabled = false;
    startBtn.classList.remove("active");
    pauseBtn.classList.add("active");
  }
}

function pause() {
  if (running) {
    clearInterval(timerInterval);
    elapsed += Date.now() - startTime;
    running = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    pauseBtn.classList.remove("active");
    startBtn.classList.add("active");
  }
}

function reset() {
  clearInterval(timerInterval);
  startTime = 0;
  elapsed = 0;
  running = false;
  laps = [];
  updateDisplay();
  display.textContent = "00:00:00.00";
  lapsDiv.innerHTML = "";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resetBtn.disabled = true;
  lapBtn.disabled = true;
  startBtn.classList.add("active");
  pauseBtn.classList.remove("active");
}

function lap() {
  const currentLap = elapsed + (running ? Date.now() - startTime : 0);
  laps.push(currentLap);
  renderLaps();
}

function renderLaps() {
  lapsDiv.innerHTML = laps.map((t, i) =>
    `<div class="lap-time">
      <span>Lap ${i+1}</span>
      <span>${formatTime(t)}</span>
    </div>`
  ).join('');
}

// Button event listeners
startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', lap);

// Initial state
updateDisplay();
startBtn.classList.add("active");
