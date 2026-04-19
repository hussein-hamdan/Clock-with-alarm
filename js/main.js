let alarmTime = null;
let alarmTriggered = false;
let snoozeTimeout = null;

// Simple beep sound using data URL
const alarmSound = new Audio(
  "data:audio/mp3;base64,SUQzAwAAAAAAflRFTkMAAAAAAA==",
);

function updateClock() {
  const now = new Date();
  let h = String(now.getHours()).padStart(2, "0");
  let m = String(now.getMinutes()).padStart(2, "0");
  let s = String(now.getSeconds()).padStart(2, "0");

  document.getElementById("clock").textContent = `${h}::${m}::${s}`;

  if (alarmTime && !alarmTriggered) {
    const current = `${h}:${m}`;
    if (current === alarmTime) {
      triggerAlarm();
    }
  }
}

function setAlarm() {
  const input = document.getElementById("alarmTime").value;
  if (!input) return alert("Set a valid time!");

  alarmTime = input;
  alarmTriggered = false;
  alert("Alarm set for " + alarmTime);
}

function triggerAlarm() {
  alarmTriggered = true;
  document.getElementById("message").classList.remove("hidden");
  document.getElementById("snoozeBtn").classList.remove("hidden");

  alarmSound.play().catch(() => {
    console.log("Audio play failed (browser restriction).");
  });
}

function snooze() {
  document.getElementById("message").classList.add("hidden");
  document.getElementById("snoozeBtn").classList.add("hidden");

  alarmTriggered = false;

  const snoozeTime = new Date(Date.now() + 2 * 60 * 1000);
  let h = String(snoozeTime.getHours()).padStart(2, "0");
  let m = String(snoozeTime.getMinutes()).padStart(2, "0");

  alarmTime = `${h}:${m}`;

  alert("Snoozed for 2 minutes");
}

setInterval(updateClock, 1000);
updateClock();
