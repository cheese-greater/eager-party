// Now and then a turkey waddles across the bottom of the window, gobbling halfway. Click it and it
// gobbles again, shedding a few feathers. The join button calls one out right away.

import { randomBetween } from "./random.js";

const WALK_SPEED = 110; // px per second
const TURKEY_WIDTH = 88;
const GOBBLE_MILLISECONDS = 1300;

const FEATHER_COLORS = ["#c75c1e", "#f2c14e", "#7a2e0e", "#d2691e", "#9a6b0a"];
const FEATHER_ANGLES = [-60, -36, -12, 12, 36];

// Facing right. The tail feathers fan out around the turkey's rump at (44, 50).
const TURKEY_SVG = `
  ${FEATHER_ANGLES.map(
    (angle, index) => `<ellipse cx="44" cy="26" rx="8" ry="20" fill="${FEATHER_COLORS[index]}"
      stroke="#1b1035" stroke-width="2.5" transform="rotate(${angle} 44 50)"/>`
  ).join("")}
  <g stroke="#f2a33c" stroke-width="3" stroke-linecap="round">
    <path d="M45 68 L43 78 M39 78 L47 78"/>
    <path d="M55 68 L57 78 M53 78 L61 78"/>
  </g>
  <circle cx="50" cy="52" r="19" fill="#7a4a24" stroke="#1b1035" stroke-width="3"/>
  <ellipse cx="46" cy="55" rx="11" ry="7" fill="#5c3317"/>
  <circle cx="72" cy="33" r="9" fill="#8a5a34" stroke="#1b1035" stroke-width="2.5"/>
  <polygon points="80,32 89,35 80,38" fill="#f2c14e" stroke="#1b1035" stroke-width="1.5" stroke-linejoin="round"/>
  <ellipse cx="79" cy="43" rx="2.5" ry="5" fill="#e23a4f" stroke="#1b1035" stroke-width="1.5"/>
  <circle cx="74" cy="31" r="1.8" fill="#1b1035"/>`;

export function startTurkeyParade({ burst, prefersReducedMotion }) {
  if (prefersReducedMotion) return {};

  let walkingTurkey = null;
  let nextVisit;

  function sendTurkey() {
    if (walkingTurkey) return;
    clearTimeout(nextVisit);

    const fromLeft = Math.random() < 0.5;
    const turkey = document.createElement("div");
    turkey.className = "turkey decoration";
    turkey.setAttribute("aria-hidden", "true");
    turkey.innerHTML = `
      <span class="turkey-gobble">Gobble gobble!</span>
      <div class="turkey-waddle">
        <svg viewBox="0 0 100 80" class="${fromLeft ? "" : "facing-left"}">${TURKEY_SVG}</svg>
      </div>`;
    document.body.append(turkey);
    walkingTurkey = turkey;

    let gobbleTimer;
    function gobble() {
      turkey.classList.add("gobbling");
      clearTimeout(gobbleTimer);
      gobbleTimer = setTimeout(() => turkey.classList.remove("gobbling"), GOBBLE_MILLISECONDS);
    }

    const startX = fromLeft ? -TURKEY_WIDTH : innerWidth;
    const endX = fromLeft ? innerWidth : -TURKEY_WIDTH;
    const walkMilliseconds = (Math.abs(endX - startX) / WALK_SPEED) * 1000;
    const walk = turkey.animate(
      [{ transform: `translateX(${startX}px)` }, { transform: `translateX(${endX}px)` }],
      { duration: walkMilliseconds, easing: "linear" }
    );
    const midwayGobble = setTimeout(gobble, walkMilliseconds / 2);

    turkey.addEventListener("click", (event) => {
      // This gets its own burst instead of the little one for clicking the background.
      event.stopPropagation();
      gobble();
      const turkeyBox = turkey.getBoundingClientRect();
      burst(turkeyBox.left + turkeyBox.width / 2, turkeyBox.top + turkeyBox.height / 3, {
        pieceCount: 24,
        power: 7,
        colors: FEATHER_COLORS,
        shapes: ["leaf"]
      });
    });

    walk.onfinish = () => {
      clearTimeout(midwayGobble);
      clearTimeout(gobbleTimer);
      turkey.remove();
      walkingTurkey = null;
      nextVisit = setTimeout(sendTurkey, randomBetween(15000, 30000));
    };
  }

  nextVisit = setTimeout(sendTurkey, 4000);

  return { onJoin: sendTurkey };
}
