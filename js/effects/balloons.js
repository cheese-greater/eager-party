// Balloons float up from the bottom of the window every so often, swaying on their strings.
// They drift in front of the page so they can be popped anywhere: click or tap one and it bursts
// into confetti. The join button lets a couple go from right beside it.

import { pickRandom, randomBetween } from "./random.js";

const BALLOON_COLORS = ["#ff5fa2", "#ffe156", "#5ee7a0", "#5ab8ff", "#b46bff", "#ff8a3d"];
const MAX_BALLOONS_IN_THE_AIR = 8;
const BALLOON_WIDTH = 54;

function balloonMarkup(color) {
  return `
    <div class="balloon-sway">
      <svg viewBox="0 0 60 110" aria-hidden="true">
        <path d="M30 76 Q26 88 32 96 Q38 104 30 110" fill="none" stroke="#1b1035" stroke-width="1.5"/>
        <ellipse cx="30" cy="36" rx="26" ry="32" fill="${color}" stroke="#1b1035" stroke-width="3"/>
        <path d="M26 68 L30 76 L34 68 Z" fill="${color}" stroke="#1b1035" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="19" cy="24" rx="5" ry="10" fill="#ffffff" opacity="0.5" transform="rotate(-20 19 24)"/>
      </svg>
    </div>`;
}

export function startBalloons({ burst, joinButton, prefersReducedMotion }) {
  if (prefersReducedMotion) return {};

  function releaseBalloon(fromX = innerWidth * randomBetween(0.05, 0.9)) {
    if (document.querySelectorAll(".balloon").length >= MAX_BALLOONS_IN_THE_AIR) return;

    const color = pickRandom(BALLOON_COLORS);
    const balloon = document.createElement("div");
    balloon.className = "balloon decoration";
    balloon.setAttribute("aria-hidden", "true");
    balloon.style.left = `${fromX - BALLOON_WIDTH / 2}px`;
    balloon.innerHTML = balloonMarkup(color);
    document.body.append(balloon);

    const flight = balloon.animate(
      [{ transform: "translateY(0)" }, { transform: `translateY(${-(innerHeight + 260)}px)` }],
      { duration: randomBetween(11000, 16000), easing: "linear" }
    );
    flight.onfinish = () => balloon.remove();

    balloon.addEventListener("click", (event) => {
      // This pop gets its own burst instead of the little one for clicking the background.
      event.stopPropagation();
      const box = balloon.getBoundingClientRect();
      burst(box.left + box.width / 2, box.top + box.width / 2, {
        pieceCount: 45,
        power: 8,
        colors: [color, color, "#fffdf6"]
      });
      flight.cancel();
      balloon.remove();
    });
  }

  function releaseNow() {
    releaseBalloon();
    setTimeout(releaseNow, randomBetween(2500, 6000));
  }
  setTimeout(releaseNow, 1500);

  return {
    onJoin() {
      const buttonBox = joinButton.getBoundingClientRect();
      releaseBalloon(buttonBox.left - 20);
      releaseBalloon(buttonBox.right + 20);
    }
  };
}
