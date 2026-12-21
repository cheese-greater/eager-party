// With every click of the join button, Cupid fires an arrow in from the side of the window.
// It flies straight into the button and bursts into hearts.

import { randomBetween } from "./random.js";

const FLIGHT_MILLISECONDS = 420;

// Pointing right, with the tip at the right edge, halfway down.
const ARROW_SVG = `
  <svg viewBox="0 0 90 20" aria-hidden="true">
    <line x1="10" y1="10" x2="80" y2="10" stroke="#1b1035" stroke-width="3" stroke-linecap="round"/>
    <path d="M2 3 L14 10 L2 17 L6 10 Z" fill="#ffb3c6" stroke="#1b1035" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 3 L24 10 L12 17 L16 10 Z" fill="#ffb3c6" stroke="#1b1035" stroke-width="2" stroke-linejoin="round"/>
    <path d="M76 3 L89 10 L76 17 Z" fill="#e5383b" stroke="#1b1035" stroke-width="2" stroke-linejoin="round"/>
  </svg>`;

export function startCupidArrows({ burst, joinButton, prefersReducedMotion }) {
  if (prefersReducedMotion) return {};

  function fireArrow() {
    const buttonBox = joinButton.getBoundingClientRect();
    const targetX = buttonBox.left + buttonBox.width / 2;
    const targetY = buttonBox.top + buttonBox.height / 2;
    const startX = Math.random() < 0.5 ? -100 : innerWidth + 100;
    const startY = innerHeight * randomBetween(0.1, 0.5);
    const angle = Math.atan2(targetY - startY, targetX - startX);

    // The arrow's tip sits on the element's own (0, 0), so moving that point moves the tip.
    const arrow = document.createElement("div");
    arrow.className = "cupid-arrow decoration";
    arrow.innerHTML = ARROW_SVG;
    document.body.append(arrow);

    const flight = arrow.animate(
      [
        { transform: `translate(${startX}px, ${startY}px) rotate(${angle}rad)` },
        { transform: `translate(${targetX}px, ${targetY}px) rotate(${angle}rad)` }
      ],
      { duration: FLIGHT_MILLISECONDS, easing: "cubic-bezier(.3, .1, .6, 1)", fill: "forwards" }
    );

    flight.onfinish = () => {
      burst(targetX, targetY, { pieceCount: 50, power: 9, shapes: ["heart"] });
      // It sticks in the button for a moment, then fades away.
      const fade = arrow.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 250, fill: "forwards" });
      fade.onfinish = () => arrow.remove();
    };
  }

  return { onJoin: fireArrow };
}
