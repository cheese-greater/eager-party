// Entry point. pick-theme.js has already chosen today's theme; this sets up the page for it.

import { startAmbientParticles } from "./effects/ambient.js";
import { createConfetti } from "./effects/confetti.js";
import { THEMES } from "./themes/index.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const theme = THEMES[document.documentElement.dataset.theme] ?? THEMES.normal;
const burst = createConfetti(
  document.getElementById("confetti"),
  { colors: theme.colors, shapes: theme.confettiShapes },
  prefersReducedMotion
);

// How far (in px) from its spot the join button notices the mouse, and how far it will stretch toward it.
const JOIN_BUTTON_REACH = 360;
const JOIN_BUTTON_MAX_PULL = 150;

// Checked from the longest stay down, so the first match is the best one earned.
const VISIT_MILESTONES = [
  { seconds: 900, note: "OK, you live here now. I made up the guest room" },
  { seconds: 300, note: "You're basically family" },
  { seconds: 60, note: "A whole minute?? I'm framing this" },
  { seconds: 30, note: "I'm naming a snack after you" },
  { seconds: 10, note: "Already a legend" }
];

applySeasonalText();
buildBouncingTitle();
typeStatusMessagesForever();
startVisitTimer();
const effectHooks = startSeasonalDecorations();
setUpJoinButton();
setUpLeaveButton();
setUpClingyTabTitle();
setUpCelebrations();
registerServiceWorker();
setPretendTrackingCookie();

function applySeasonalText() {
  document.title = theme.title;
  if (theme.extraDefinition) {
    const definition = document.createElement("li");
    definition.textContent = theme.extraDefinition;
    document.getElementById("definitions").append(definition);
  }
  if (theme.guests) document.getElementById("guests").textContent = theme.guests;
  if (theme.footer) document.getElementById("footer").textContent = theme.footer;
}

// The title's text is already in the page so it shows before any script loads. This swaps it for
// one span per letter, each hopping on its own delay, and the first one can wear the theme's hat.
function buildBouncingTitle() {
  const title = document.getElementById("title");
  const letters = [...title.textContent].map((character, index) => {
    const letter = document.createElement("span");
    letter.textContent = character;
    letter.setAttribute("aria-hidden", "true");
    letter.style.animationDelay = `${index * 0.08}s`;
    if (index === 0 && theme.hat) {
      letter.insertAdjacentHTML(
        "beforeend",
        `<svg class="hat" viewBox="0 0 100 80" aria-hidden="true">${theme.hat}</svg>`
      );
    }
    return letter;
  });
  title.replaceChildren(...letters);
}

// The eager countdown to the next big day, from what pick-theme.js worked out, or null once it has passed.
function countdownMessage() {
  const daysToGo = Number(document.documentElement.dataset.daysToBigDay);
  const bigDayName = THEMES[document.documentElement.dataset.bigDayTheme]?.bigDayName;
  if (!bigDayName || !(daysToGo >= 0)) return null;

  if (daysToGo === 0) return `It's ${bigDayName}!! It's actually, finally here!!`;
  if (daysToGo === 1) return capitalize(`${bigDayName} is TOMORROW!! I'm not even going to try to sleep.`);
  return `${daysToGo} more sleeps until ${bigDayName}!! Not that I'm counting.`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Types each message out letter by letter, pauses, then moves on to the next, forever.
// The untyped rest of the line sits invisibly after the caret, so the line breaks are
// fixed from the first letter and words never jump around while typing.
function typeStatusMessagesForever() {
  const typedPart = document.getElementById("status-typed");
  const untypedPart = document.getElementById("status-untyped");
  const announcer = document.getElementById("status-announcer");
  const messages = [...theme.messages];
  const countdown = countdownMessage();
  // Second in line, right after the hello.
  if (countdown) messages.splice(1, 0, countdown);
  let messageIndex = 0;

  function typeNextMessage() {
    const letters = [...messages[messageIndex]];
    messageIndex = (messageIndex + 1) % messages.length;
    announcer.textContent = letters.join("");

    if (prefersReducedMotion) {
      typedPart.textContent = letters.join("");
      untypedPart.textContent = "";
      setTimeout(typeNextMessage, 3500);
      return;
    }

    let typedCount = 0;
    function typeNextLetter() {
      typedCount++;
      typedPart.textContent = letters.slice(0, typedCount).join("");
      untypedPart.textContent = letters.slice(typedCount).join("");
      if (typedCount < letters.length) setTimeout(typeNextLetter, 38 + Math.random() * 40);
      else setTimeout(typeNextMessage, 2600);
    }
    typeNextLetter();
  }

  typeNextMessage();
}

function startVisitTimer() {
  const timer = document.getElementById("timer");
  const arrivedAt = Date.now();

  setInterval(() => {
    const secondsHere = Math.floor((Date.now() - arrivedAt) / 1000);
    const milestone = VISIT_MILESTONES.find((candidate) => secondsHere >= candidate.seconds);
    const note = milestone ? `. ${milestone.note}` : "";
    timer.textContent = `You've been here ${formatDuration(secondsHere)}${note}`;
  }, 1000);
}

function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes ? `${minutes}m ${seconds}s` : `${seconds}s`;
}

// Starts the theme's drifting particles and its seasonal effects, if it has them.
// Returns each effect's hooks (like onJoin), for notifyEffects to call.
function startSeasonalDecorations() {
  if (theme.ambient && !prefersReducedMotion) {
    startAmbientParticles(document.getElementById("ambient"), theme.ambient);
  }

  const page = {
    burst,
    prefersReducedMotion,
    joinButton: document.getElementById("join"),
    announce(text) {
      document.getElementById("join-reply").textContent = text;
    }
  };
  return (theme.effects ?? []).map((startEffect) => startEffect(page) ?? {});
}

// Calls a hook (such as "onJoin") on every effect that has it.
function notifyEffects(hookName, ...details) {
  for (const hooks of effectHooks) hooks[hookName]?.(...details);
}

// The join button leans toward the mouse, begging louder the closer it gets.
function setUpJoinButton() {
  const button = document.getElementById("join");
  const buttonSpot = button.parentElement;
  const reply = document.getElementById("join-reply");
  let clickCount = 0;
  button.textContent = theme.idle;

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;

    const spotBox = buttonSpot.getBoundingClientRect();
    const offsetX = event.clientX - (spotBox.left + spotBox.width / 2);
    const offsetY = event.clientY - (spotBox.top + spotBox.height / 2);
    const distance = Math.hypot(offsetX, offsetY);

    if (distance > 0 && distance < JOIN_BUTTON_REACH) {
      const pull = Math.min(distance * 0.55, JOIN_BUTTON_MAX_PULL);
      const moveX = (offsetX / distance) * pull;
      const moveY = (offsetY / distance) * pull;
      const tilt = moveX / 12;
      button.style.transform = `translate(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
      const closeness = 1 - distance / JOIN_BUTTON_REACH;
      const eagerness = Math.min(theme.near.length - 1, Math.floor(closeness * theme.near.length));
      if (!clickCount) button.textContent = theme.near[eagerness];
      notifyEffects("onApproach", closeness);
    } else {
      button.style.transform = "";
      if (!clickCount) button.textContent = theme.idle;
      notifyEffects("onApproach", 0);
    }
  });

  button.addEventListener("click", () => {
    clickCount++;
    const buttonBox = button.getBoundingClientRect();
    burst(buttonBox.left + buttonBox.width / 2, buttonBox.top + buttonBox.height / 2, {
      pieceCount: 90 + Math.min(clickCount * 10, 120),
      power: 11
    });
    button.textContent = clickCount === 1 ? theme.clicked : `Again!! (${clickCount})`;
    const latestReply = theme.replies.findLast((candidate) => clickCount >= candidate.clicks);
    if (latestReply) reply.textContent = latestReply.text;
    notifyEffects("onJoin", clickCount);
  });
}

// The leave button does not want you to leave. Each click is a new plea; the last one gets confetti.
function setUpLeaveButton() {
  const leave = document.getElementById("leave");
  let pleaCount = 0;

  leave.addEventListener("click", () => {
    leave.textContent = theme.pleas[Math.min(pleaCount, theme.pleas.length - 1)];
    pleaCount++;
    if (pleaCount === theme.pleas.length) {
      const leaveBox = leave.getBoundingClientRect();
      burst(leaveBox.left + leaveBox.width / 2, leaveBox.top, { pieceCount: 40, power: 7 });
    }
  });
}

// The tab title begs you to come back while you're away, and celebrates when you do.
function setUpClingyTabTitle() {
  let restoreTitleTimer;

  document.addEventListener("visibilitychange", () => {
    clearTimeout(restoreTitleTimer);
    if (document.hidden) {
      document.title = theme.away;
      return;
    }
    document.title = "YOU'RE BACK!! 🎉";
    burst(innerWidth / 2, innerHeight * 0.3, { pieceCount: 80, power: 11 });
    restoreTitleTimer = setTimeout(() => {
      document.title = theme.title;
    }, 2500);
  });
}

function setUpCelebrations() {
  // A welcome burst from both top corners.
  setTimeout(() => {
    burst(innerWidth * 0.2, innerHeight * 0.25, { pieceCount: 60, power: 10 });
    burst(innerWidth * 0.8, innerHeight * 0.25, { pieceCount: 60, power: 10 });
  }, 350);

  // Clicking anywhere that isn't a button sets off a little one.
  document.addEventListener("click", (event) => {
    if (event.target.closest("button")) return;
    burst(event.clientX, event.clientY, { pieceCount: 18, power: 6 });
  });
}

// Makes the page installable as an app and lets it load offline. Once the page has loaded, it hands
// the service worker the address of every file it used, so the worker needs no file list of its own.
function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  addEventListener("load", async () => {
    await navigator.serviceWorker.register("/sw.js");
    const registration = await navigator.serviceWorker.ready;
    const loadedFiles = performance.getEntriesByType("resource").map((entry) => entry.name);
    registration.active.postMessage({ type: "cache-files", urls: loadedFiles });
  });
}

// A cookie dressed up as an analytics tracker's visitor ID, for anyone who goes looking in their
// browser's storage. It holds nothing about anyone and nothing ever reads it; it's here because it's funny.
// It even asks to be kept for 400 days, the longest browsers allow, the way a real tracker would.
function setPretendTrackingCookie() {
  const fakeVisitorId = "EP1.2.1234567890.this-cookie-does-nothing.I-put-it-here-because-it's-funny";
  const fourHundredDaysInSeconds = 400 * 24 * 60 * 60;
  document.cookie = `_eager_tracking_id=${fakeVisitorId}; max-age=${fourHundredDaysInSeconds}; path=/; samesite=lax`;
}
