const clock = document.getElementById("clock");
const alarmInput = document.getElementById("alarmTime");
const setBtn = document.getElementById("setBtn");
const clearBtn = document.getElementById("clearBtn");
const snoozeBtn = document.getElementById("snoozeBtn");
const statusText = document.getElementById("status");
const sound = document.getElementById("sound");

let alarmTime = null;
let alarmActive = false;

function updateClock() {
  const now = new Date();

  let h = String(now.getHours()).padStart(2, '0');
  let m = String(now.getMinutes()).padStart(2, '0');
  let s = String(now.getSeconds()).padStart(2, '0');

  clock.textContent = `${h}:${m}:${s}`;

  if (alarmActive && alarmTime === `${h}:${m}`) {
    triggerAlarm();
  }
}
setInterval(updateClock, 1000);


setBtn.onclick = () => {
  if (!alarmInput.value) {
    alert("Select time first");
    return;
  }
  alarmTime = alarmInput.value;
  alarmActive = true;
  statusText.textContent = "Alarm set for " + alarmTime;
};

clearBtn.onclick = () => {
  stopAlarm();
  alarmActive = false;
  alarmTime = null;
  statusText.textContent = "Alarm cleared";
};

function triggerAlarm() {
  alarmActive = false;
  sound.play();
  statusText.textContent = "⏰ Ringing...";
}

function stopAlarm() {
  sound.pause();
  sound.currentTime = 0;
}
snoozeBtn.onclick = () => {
  if (!sound.paused) {
    stopAlarm();

    const now = new Date();
    now.setMinutes(now.getMinutes() + 2);

    let h = String(now.getHours()).padStart(2, '0');
    let m = String(now.getMinutes()).padStart(2, '0');

    alarmTime = `${h}:${m}`;
    alarmActive = true;
    statusText.textContent = "Snoozed to " + alarmTime;
  }
};