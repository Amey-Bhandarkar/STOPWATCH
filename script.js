let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
const hoursElem = document.getElementById('hours');
const minutesElem = document.getElementById('minutes');
const secondsElem = document.getElementById('seconds');
const millisecondsElem = document.getElementById('milliseconds');

const startBtn = document.getElementById('start');
const lapBtn = document.getElementById('lap');
const resetBtn = document.getElementById('reset');
const lapList = document.getElementById('lapList');

function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    milliseconds: String(milliseconds).padStart(3, '0')
  };
}

function updateDisplay() {
  const time = formatTime(elapsedTime);
  hoursElem.textContent = time.hours;
  minutesElem.textContent = time.minutes;
  secondsElem.textContent = time.seconds;
  millisecondsElem.textContent = time.milliseconds;
}

function startTimer() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10);
  startBtn.textContent = "PAUSE";
  lapBtn.disabled = false;
  resetBtn.disabled = false;
}

function stopTimer() {
  clearInterval(timerInterval);
  startBtn.textContent = "START";
  lapBtn.disabled = true;
}

function resetTimer() {
  stopTimer();
  elapsedTime = 0;
  updateDisplay();
  lapList.innerHTML = '';
  lapBtn.disabled = true;
  resetBtn.disabled = true;
}

function addLap() {
  const lapTime = formatTime(elapsedTime);
  const lapText = `${lapTime.hours}:${lapTime.minutes}:${lapTime.seconds}.${lapTime.milliseconds}`;
  const lapItem = document.createElement('li');
  lapItem.textContent = lapText;
  lapList.appendChild(lapItem);
}

// Button Listeners
startBtn.addEventListener('click', () => {
  if (!timerInterval) {
    startTimer();
  } else {
    stopTimer();
    timerInterval = null;
  }
});

lapBtn.addEventListener('click', addLap);

resetBtn.addEventListener('click', () => {
  resetTimer();
  timerInterval = null;
});

// Init display
updateDisplay();