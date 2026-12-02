// =====================================================
// MIDNIGHT FOCUS - all the JavaScript
// Each feature is in its own section so it's easy to read.
// =====================================================


// =====================================================
// 1. LIVE CLOCK, DATE, GREETING + SUN/MOON ICON
// =====================================================
const clockTime = document.getElementById("clock-time");
const clockDate = document.getElementById("clock-date");
const greetingText = document.getElementById("greeting-text");
const sunIcon = document.getElementById("sun-icon");

function updateClock() {
  const now = new Date();

  clockTime.textContent = " " + now.toLocaleTimeString("en-US");
  clockDate.textContent = now.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const hour = now.getHours();
  if (hour < 12) {
    greetingText.textContent = "Good Morning";
    sunIcon.className = "bi bi-sun sun";
  } else if (hour < 17) {
    greetingText.textContent = "Good Afternoon";
    sunIcon.className = "bi bi-sun sun";
  } else {
    greetingText.textContent = "Good Evening";
    sunIcon.className = "bi bi-moon-stars sun";
  }
}

updateClock();
setInterval(updateClock, 1000);


// =====================================================
// 2. POMODORO TIMER
// =====================================================
const timerDisplay = document.getElementById("timer-display");
const timerLabel = document.getElementById("timer-label");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const modeButtons = document.querySelectorAll(".break span");

// minutes for each mode
const modes = [
  { name: "Focus Time", minutes: 25 },
  { name: "Short Break", minutes: 5 },
  { name: "Long Break", minutes: 15 }
];

let currentMode = 0;              // 0 = Focus, 1 = Short break, 2 = Long break
let secondsLeft = modes[0].minutes * 60;
let timerId = null;               // null means the timer is not running

// turns 1500 seconds into "25:00"
function formatTime(totalSeconds) {
  const min = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}

function showTimer() {
  timerDisplay.textContent = formatTime(secondsLeft);
  timerLabel.textContent = modes[currentMode].name;
  // show the timer in the browser tab title while it runs
  document.title = timerId ? formatTime(secondsLeft) + " - Midnight Focus" : "Midnight Focus";
}

function startTimer() {
  if (timerId !== null) return; // already running, do nothing

  timerId = setInterval(function () {
    secondsLeft--;
    showTimer();

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      timerDisplay.textContent = "00:00";
      timerLabel.textContent = "Time's up! 🎉";
      document.title = "Time's up! - Midnight Focus";
      playBeep();
    }
  }, 1000);

  startBtn.textContent = " Running";
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
  startBtn.textContent = " Start";
  showTimer();
}

function resetTimer() {
  pauseTimer();
  secondsLeft = modes[currentMode].minutes * 60;
  showTimer();
}

function changeMode(index) {
  currentMode = index;

  // move the purple "active" highlight to the clicked button
  modeButtons.forEach(function (btn) {
    btn.classList.remove("active");
  });
  modeButtons[index].classList.add("active");

  resetTimer();
}

// a small "beep" sound made by the browser (no audio file needed)
function playBeep() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  oscillator.frequency.value = 880;
  oscillator.connect(audioCtx.destination);
  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.6);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
modeButtons.forEach(function (btn, index) {
  btn.addEventListener("click", function () {
    changeMode(index);
  });
});

showTimer();


// =====================================================
// 3. TASKS (add, tick, delete, counter, saved in browser)
// =====================================================
const taskInput = document.getElementById("btn1");
const addBtn = document.getElementById("btn2");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

// load saved tasks, or use these if nothing is saved yet
let tasks = JSON.parse(localStorage.getItem("tasks")) || [
  { text: "Completed Javascript Project", time: "10:00 AM", done: true },
  { text: "Study Data Structures", time: "12:00 PM", done: false },
  { text: "Read 20 pages of book", time: "03:00 PM", done: true },
  { text: "Practicing English Speaking", time: "03:00 PM", done: false }
];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// draws all tasks on the page from the "tasks" array
function renderTasks() {
  taskList.innerHTML = ""; // clear the old list

  tasks.forEach(function (task, index) {
    const div = document.createElement("div");
    div.className = task.done ? "task completed" : "task";

    div.innerHTML = `
      <div class="left">
        <span class="circle ${task.done ? "checked" : ""}">${task.done ? "✓" : ""}</span>
        <span class="text"></span>
      </div>
      <div class="right">
        <span class="task-time">${task.time}</span>
        <button class="menu-btn" title="Delete task">⋮</button>
      </div>
    `;
    // textContent keeps the page safe if someone types HTML in a task
    div.querySelector(".text").textContent = task.text;

    // click the circle or the text to mark done / not done
    div.querySelector(".left").addEventListener("click", function () {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      renderTasks();
    });

    // click ⋮ to delete
    div.querySelector(".menu-btn").addEventListener("click", function () {
      if (confirm('Delete "' + task.text + '"?')) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      }
    });

    taskList.appendChild(div);
  });

  // update "2/4 Completed"
  const doneCount = tasks.filter(function (t) { return t.done; }).length;
  taskCount.textContent = doneCount + "/" + tasks.length + " Completed";
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    taskInput.focus();
    return; // don't add empty tasks
  }

  const time = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  tasks.push({ text: text, time: time, done: false });

  taskInput.value = "";
  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);
// pressing Enter also adds the task
taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addTask();
});

renderTasks();


// =====================================================
// 4. QUOTE OF THE DAY (click ↻ for a new one)
// =====================================================
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteRefresh = document.getElementById("quote-refresh");

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "Small steps every day add up to big results.", author: "Unknown" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" }
];

let quoteIndex = 0;

function showNextQuote() {
  // pick a random quote that is different from the current one
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * quotes.length);
  } while (newIndex === quoteIndex);
  quoteIndex = newIndex;

  quoteText.textContent = '"' + quotes[quoteIndex].text + '"';
  quoteAuthor.textContent = "— " + quotes[quoteIndex].author;

  // spin the ↻ icon a little
  quoteRefresh.classList.add("spin-once");
  setTimeout(function () {
    quoteRefresh.classList.remove("spin-once");
  }, 500);
}

quoteRefresh.addEventListener("click", showNextQuote);


// =====================================================
// 5. MOOD / THEME (background picture fades + rain effect)
// =====================================================
const moods = document.querySelectorAll(".mood");
const themeNames = ["night", "rain", "coffee", "forest", "sunset", "focus"];

// two background layers: one is visible, the other waits.
// We put the new picture on the hidden one, then fade it in.
const bgLayers = [document.getElementById("bg-a"), document.getElementById("bg-b")];
let visibleLayer = 0;

function changeBackground(name) {
  const nextLayer = 1 - visibleLayer;           // the hidden one (0 -> 1, 1 -> 0)

  bgLayers[nextLayer].className = "bg-layer bg-" + name;
  void bgLayers[nextLayer].offsetWidth;          // small trick: lets the fade animation restart
  bgLayers[nextLayer].classList.add("show");     // fade in new picture
  bgLayers[visibleLayer].classList.remove("show"); // fade out old picture

  visibleLayer = nextLayer;
}

// rain effect: create many small drops with random position and speed
const rainBox = document.getElementById("rain");

function startRain() {
  rainBox.innerHTML = "";
  for (let i = 0; i < 90; i++) {
    const drop = document.createElement("span");
    drop.className = "drop";
    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = 0.6 + Math.random() * 0.8 + "s";
    drop.style.animationDelay = Math.random() * 2 + "s";
    drop.style.opacity = 0.3 + Math.random() * 0.7;
    rainBox.appendChild(drop);
  }
}

function stopRain() {
  rainBox.innerHTML = "";
}

function setMood(index) {
  // move the purple border to the clicked mood
  moods.forEach(function (m) {
    m.classList.remove("active");
  });
  moods[index].classList.add("active");

  const name = themeNames[index];
  changeBackground(name);

  if (name === "rain") startRain();
  else stopRain();

  localStorage.setItem("mood", index); // remember it after refresh
}

moods.forEach(function (mood, index) {
  mood.addEventListener("click", function () {
    setMood(index);
  });
});

setMood(Number(localStorage.getItem("mood")) || 0);


// =====================================================
// 6. SIDEBAR NAVIGATION + SOCIAL LINKS
// =====================================================
const navItems = document.querySelectorAll(".nav-button span");

// where each menu item scrolls to (null = not built yet)
const navTargets = [
  ".greeting",      // Dashboard
  ".pomodoro",      // Timer
  ".Tasks",         // Task
  null,             // Statistic
  ".mood-card",     // Mood
  null              // Setting
];

navItems.forEach(function (item, index) {
  item.addEventListener("click", function () {
    navItems.forEach(function (n) { n.classList.remove("nav-active"); });
    item.classList.add("nav-active");

    if (navTargets[index]) {
      document.querySelector(navTargets[index]).scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      alert(item.textContent.trim() + " page is coming soon! 🚀");
    }
  });
});
navItems[0].classList.add("nav-active");

// social icons open in a new tab - change the links to your own
document.querySelector(".social-icon .bi-github").addEventListener("click", function () {
  window.open("https://github.com/code-amisha", "_blank");
});
document.querySelector(".social-icon .bi-twitter").addEventListener("click", function () {
  window.open("https://twitter.com/", "_blank");
});
document.querySelector(".social-icon .bi-instagram").addEventListener("click", function () {
  window.open("https://instagram.com/", "_blank");
});