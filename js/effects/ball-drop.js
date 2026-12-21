// New Year's ball drop. A glittering ball hangs on a pole at the side of the page.
// The eager host keeps rehearsing: every so often the ball slides down while the sign counts
// down from 10, then the sign lights up with the new year and confetti flies. The join button
// starts a rehearsal right away. In the last minute of December 31 (the visitor's local time)
// it does the real thing: a 60-second drop that lands exactly at midnight.

import { randomBetween } from "./random.js";

// In milliseconds.
const DURATIONS = {
  waitAtTop: 8000,
  rehearsalDrop: 10000,
  rehearsalCelebration: 4000,
  midnightDrop: 60000,
  midnightCelebration: 30000,
  rise: 2500
};

const BALL_SVG = `
  <defs>
    <radialGradient id="ball-drop-shine" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.4" stop-color="#d9e2ff"/>
      <stop offset="1" stop-color="#7b6cf6"/>
    </radialGradient>
    <clipPath id="ball-drop-clip"><circle cx="50" cy="50" r="44"/></clipPath>
  </defs>
  <circle cx="50" cy="50" r="44" fill="url(#ball-drop-shine)"/>
  <g clip-path="url(#ball-drop-clip)" fill="none" stroke="#1b1035" stroke-opacity="0.3" stroke-width="1.5">
    <ellipse cx="50" cy="50" rx="15" ry="44"/>
    <ellipse cx="50" cy="50" rx="31" ry="44"/>
    <line x1="50" y1="0" x2="50" y2="100"/>
    <line x1="0" y1="22" x2="100" y2="22"/>
    <line x1="0" y1="36" x2="100" y2="36"/>
    <line x1="0" y1="50" x2="100" y2="50"/>
    <line x1="0" y1="64" x2="100" y2="64"/>
    <line x1="0" y1="78" x2="100" y2="78"/>
  </g>
  <g class="ball-drop-glints">
    <circle cx="34" cy="30" r="4" fill="#ffffff"/>
    <circle cx="62" cy="42" r="3" fill="#ffd166"/>
    <circle cx="42" cy="64" r="3" fill="#ff8fab"/>
    <circle cx="68" cy="68" r="2.5" fill="#7fe7ff"/>
    <circle cx="24" cy="52" r="2.5" fill="#9be564"/>
  </g>
  <circle cx="50" cy="50" r="44" fill="none" stroke="#1b1035" stroke-width="4"/>`;

// The year being counted down to: next year during December, this year once January arrives.
export function upcomingYear(date = new Date()) {
  return date.getMonth() === 11 ? date.getFullYear() + 1 : date.getFullYear();
}

function millisecondsUntilNewYear(date) {
  if (date.getMonth() !== 11 || date.getDate() !== 31) return Infinity;
  return new Date(date.getFullYear() + 1, 0, 1) - date;
}

function easeInOut(progress) {
  return progress < 0.5 ? 2 * progress * progress : 1 - (-2 * progress + 2) ** 2 / 2;
}

function buildBallDrop() {
  const container = document.createElement("div");
  container.className = "ball-drop decoration";
  container.setAttribute("aria-hidden", "true");
  container.innerHTML = `
    <div class="ball-drop-track">
      <div class="ball-drop-pole"></div>
      <svg class="ball-drop-ball" viewBox="0 0 100 100">${BALL_SVG}</svg>
    </div>
    <div class="ball-drop-sign" data-state="resting">${upcomingYear()}</div>`;
  document.body.append(container);

  return {
    container,
    track: container.querySelector(".ball-drop-track"),
    ball: container.querySelector(".ball-drop-ball"),
    sign: container.querySelector(".ball-drop-sign")
  };
}

export function startBallDrop({ burst, prefersReducedMotion }) {
  const { container, track, ball, sign } = buildBallDrop();
  const card = document.querySelector(".card");

  // Distance in pixels from the ball's top position to its bottom one.
  let travel = 0;

  // On narrow screens the pole would run behind the dictionary card and hide the sign,
  // so there it stops just above the card instead. The sign must already hold its text here,
  // since its height decides how long the pole is.
  function fitToPage() {
    container.style.height = "";
    const dropBox = container.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();
    const cardTopOnPage = cardBox.top + scrollY;
    if (dropBox.left < cardBox.right && dropBox.bottom > cardTopOnPage) {
      container.style.height = `${Math.max(cardTopOnPage - 12, 120)}px`;
    }
    travel = track.clientHeight - ball.getBoundingClientRect().height;
  }
  fitToPage();
  addEventListener("resize", fitToPage);

  // position: 0 is the top of the pole, 1 is the bottom.
  function placeBall(position) {
    ball.style.transform = `translateY(${(position * travel).toFixed(1)}px)`;
  }

  // state: "resting" (dim year), "counting" (countdown number), or "lit" (the new year, glowing).
  function showSign(text, state) {
    if (sign.textContent !== text) sign.textContent = text;
    sign.dataset.state = state;
  }

  if (prefersReducedMotion) {
    placeBall(1);
    showSign(String(upcomingYear()), "lit");
    return {};
  }

  function celebrate(atMidnight) {
    const signBox = sign.getBoundingClientRect();
    burst(signBox.left + signBox.width / 2, signBox.top, { pieceCount: 80, power: 10 });
    if (!atMidnight) return;

    // The real thing gets a much bigger show.
    for (let wave = 1; wave <= 8; wave++) {
      setTimeout(() => {
        const x = innerWidth * randomBetween(0.1, 0.9);
        const y = innerHeight * randomBetween(0.15, 0.5);
        burst(x, y, { pieceCount: 120, power: 12 });
      }, wave * 450);
    }
  }

  function beginPhase(name, duration, { atMidnight = false, startedAt = Date.now() } = {}) {
    return { name, duration, atMidnight, startedAt };
  }

  function phaseAfter(finished) {
    switch (finished.name) {
      case "waiting":
        return beginPhase("dropping", DURATIONS.rehearsalDrop);
      case "dropping": {
        celebrate(finished.atMidnight);
        const duration = finished.atMidnight ? DURATIONS.midnightCelebration : DURATIONS.rehearsalCelebration;
        return beginPhase("landed", duration, { atMidnight: finished.atMidnight });
      }
      case "landed":
        return beginPhase("rising", DURATIONS.rise);
      default:
        return beginPhase("waiting", DURATIONS.waitAtTop);
    }
  }

  let phase = beginPhase("waiting", DURATIONS.waitAtTop);

  function update() {
    const now = Date.now();

    // In the last minute of the year, take over with the real drop, timed to land at midnight.
    const untilMidnight = millisecondsUntilNewYear(new Date(now));
    if (untilMidnight <= DURATIONS.midnightDrop && !phase.atMidnight) {
      const startedAt = now - (DURATIONS.midnightDrop - untilMidnight);
      phase = beginPhase("dropping", DURATIONS.midnightDrop, { atMidnight: true, startedAt });
    }

    if (now - phase.startedAt >= phase.duration) phase = phaseAfter(phase);

    const elapsed = now - phase.startedAt;
    const progress = Math.min(elapsed / phase.duration, 1);
    const year = String(upcomingYear(new Date(now)));

    if (phase.name === "waiting") {
      placeBall(0);
      showSign(year, "resting");
    } else if (phase.name === "dropping") {
      placeBall(progress);
      showSign(String(Math.ceil((phase.duration - elapsed) / 1000)), "counting");
    } else if (phase.name === "landed") {
      placeBall(1);
      showSign(year, "lit");
    } else {
      placeBall(1 - easeInOut(progress));
      showSign(year, "resting");
    }

    requestAnimationFrame(update);
  }

  requestAnimationFrame(update);

  return {
    onJoin() {
      if (phase.name === "waiting") phase = beginPhase("dropping", DURATIONS.rehearsalDrop);
    }
  };
}
