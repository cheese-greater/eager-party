// An egg hunt. Six eggs hide around the page, peeking out from behind things; one of them is golden.
// Click an egg to find it. A new pill under the button keeps score.

const EGG_COLORS = ["#ff8fab", "#7fc8ff", "#7ee0a6", "#b69cff", "#ffd166"];
// No egg's center comes closer than this to the left or right edge of the page, so none hide off screen.
const EDGE_MARGIN = 18;
const EGG_OUTLINE = "M20 3 C31 3 37 21 37 32 C37 42 30 47 20 47 C10 47 3 42 3 32 C3 21 9 3 20 3 Z";

// Where each egg hides, next to a page element. alongX and alongY place it on that element's box
// (0 is the left or top edge, 1 the right or bottom), nudgeX and nudgeY shift it by a few pixels,
// and tilt leans it over. Eggs sit behind the page, so the part next to an element is hidden.
const HIDING_SPOTS = [
  { selector: ".card", alongX: 0.9, alongY: 0, nudgeX: 0, nudgeY: -14, tilt: 12 },
  { selector: "footer", alongX: 0, alongY: 0.5, nudgeX: -22, nudgeY: 0, tilt: -35 },
  { selector: ".card", alongX: 0.15, alongY: 1, nudgeX: 0, nudgeY: 12, tilt: 170 },
  { selector: ".join-spot", alongX: 1, alongY: 0.6, nudgeX: 6, nudgeY: 0, tilt: 20 },
  { selector: "#leave", alongX: 1, alongY: 0.5, nudgeX: 26, nudgeY: 0, tilt: -15 },
  { selector: "#title", alongX: 1, alongY: 0.85, nudgeX: 12, nudgeY: 0, tilt: 10, golden: true }
];

function eggMarkup(color, golden) {
  const goldShine = `
    <defs>
      <linearGradient id="golden-egg-shine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff3b0"/>
        <stop offset="0.5" stop-color="#f2c14e"/>
        <stop offset="1" stop-color="#b8860b"/>
      </linearGradient>
    </defs>`;
  return `
    <svg viewBox="0 0 40 50" aria-hidden="true">
      ${golden ? goldShine : ""}
      <path d="${EGG_OUTLINE}" fill="${golden ? "url(#golden-egg-shine)" : color}" stroke="#1b1035" stroke-width="3"/>
      <path d="M5 27 L11 22 L17 27 L23 22 L29 27 L35 22" fill="none" stroke="#fffdf6" stroke-width="3"
        stroke-linejoin="round"/>
      <circle cx="14" cy="36" r="2.5" fill="#fffdf6"/>
      <circle cx="26" cy="37" r="2.5" fill="#fffdf6"/>
    </svg>`;
}

export function startEggHunt({ burst, announce, prefersReducedMotion }) {
  const eggs = HIDING_SPOTS.map((spot, index) => {
    const egg = document.createElement("button");
    egg.type = "button";
    egg.className = spot.golden ? "easter-egg golden" : "easter-egg";
    egg.setAttribute("aria-label", spot.golden ? "A golden egg" : "A hidden egg");
    egg.style.rotate = `${spot.tilt}deg`;
    egg.innerHTML = eggMarkup(EGG_COLORS[index % EGG_COLORS.length], spot.golden);
    document.body.append(egg);
    return { egg, spot };
  });

  const score = document.createElement("span");
  score.className = "pill";
  document.querySelector(".stats").append(score);
  let foundCount = 0;

  function showScore() {
    score.textContent =
      foundCount === eggs.length ? `All ${eggs.length} eggs found!! 🧺` : `Eggs found: ${foundCount} of ${eggs.length}`;
  }
  showScore();

  // Eggs are placed in page coordinates, so they scroll along with what they hide behind.
  function hideEggs() {
    const pageWidth = document.documentElement.clientWidth;
    for (const { egg, spot } of eggs) {
      const anchorBox = document.querySelector(spot.selector).getBoundingClientRect();
      const centerX = anchorBox.left + scrollX + anchorBox.width * spot.alongX + spot.nudgeX;
      const keptOnPage = Math.min(Math.max(centerX, EDGE_MARGIN), pageWidth - EDGE_MARGIN);
      egg.style.left = `${keptOnPage}px`;
      egg.style.top = `${anchorBox.top + scrollY + anchorBox.height * spot.alongY + spot.nudgeY}px`;
    }
  }
  hideEggs();
  addEventListener("resize", hideEggs);
  // The page can also change height without the window resizing, such as when a reply appears.
  new ResizeObserver(hideEggs).observe(document.body);

  function findEgg({ egg, spot }) {
    foundCount++;
    showScore();

    const eggBox = egg.getBoundingClientRect();
    const centerX = eggBox.left + eggBox.width / 2;
    const centerY = eggBox.top + eggBox.height / 2;
    const eggsLeft = eggs.length - foundCount;

    if (spot.golden) {
      burst(centerX, centerY, {
        pieceCount: 90,
        power: 11,
        colors: ["#ffd166", "#f2c14e", "#fff3b0", "#fffdf6"],
        shapes: ["star", "egg"]
      });
      announce("THE GOLDEN EGG!! You're officially the best egg hunter in history.");
    } else {
      burst(centerX, centerY, { pieceCount: 40, power: 8 });
      announce(
        eggsLeft === 0
          ? "You found every single egg!! I'm so proud I could cry."
          : `You found one!! ${eggsLeft} more hiding...`
      );
    }

    egg.disabled = true;
    if (prefersReducedMotion) {
      egg.remove();
      return;
    }
    const vanish = egg.animate(
      [
        { transform: "translateY(0) scale(1)", opacity: 1 },
        { transform: "translateY(-24px) scale(1.5)", opacity: 0 }
      ],
      { duration: 450, easing: "ease-out" }
    );
    vanish.onfinish = () => egg.remove();
  }

  for (const hidingEgg of eggs) {
    hidingEgg.egg.addEventListener("click", () => findEgg(hidingEgg), { once: true });
  }

  return {};
}
