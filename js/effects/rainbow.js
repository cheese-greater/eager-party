// A rainbow arcs up behind the page and comes down in a pot of gold at the bottom right.
// Clicking the join button, or the pot itself where it peeks out, showers spinning gold coins.

const BAND_COLORS = ["#ff4d4d", "#ff9f1c", "#ffe156", "#5ee7a0", "#5ab8ff", "#b46bff"];
// The rainbow is drawn in a 200 x 100 box with its center at the bottom middle.
const OUTER_RADIUS = 94;
const BAND_WIDTH = 6;
const MIDDLE_RADIUS = OUTER_RADIUS - (BAND_WIDTH * (BAND_COLORS.length - 1)) / 2;
// The pot sits under the middle of the rainbow's right foot, as a share of the window's width.
const POT_POSITION = (100 + MIDDLE_RADIUS) / 200;

// A puffy cloud under the left foot: circles as [offset across, offset down, radius].
const CLOUD_PUFFS = [[-15, 3, 5], [-9, 0, 7], [0, -4, 9], [10, -1, 8], [17, 2, 6]];

const POT_SVG = `
  <svg viewBox="0 0 80 72" aria-hidden="true">
    <g fill="#f2c14e" stroke="#b8860b" stroke-width="2">
      <circle cx="40" cy="12" r="7"/>
      <circle cx="28" cy="17" r="7"/>
      <circle cx="52" cy="17" r="7"/>
      <circle cx="18" cy="24" r="7"/>
      <circle cx="35" cy="23" r="7"/>
      <circle cx="47" cy="25" r="7"/>
      <circle cx="62" cy="24" r="7"/>
    </g>
    <circle cx="38" cy="9" r="1.8" fill="#ffffff"/>
    <circle cx="50" cy="14" r="1.5" fill="#ffffff"/>
    <path d="M10 30 Q6 62 26 68 L54 68 Q74 62 70 30 Z" fill="#1b1035"/>
    <rect x="5" y="25" width="70" height="10" rx="5" fill="#3a3550" stroke="#1b1035" stroke-width="2"/>
    <path d="M18 44 Q20 56 28 60" fill="none" stroke="#5a5570" stroke-width="3" stroke-linecap="round"/>
  </svg>`;

function rainbowMarkup() {
  const bands = BAND_COLORS.map((color, index) => {
    const radius = OUTER_RADIUS - index * BAND_WIDTH;
    // pathLength="1" lets the CSS draw each band in with a dash animation, whatever its real length.
    return `<path class="rainbow-band" style="--band-index: ${index}" pathLength="1"
      d="M${100 - radius} 100 A${radius} ${radius} 0 0 1 ${100 + radius} 100"
      stroke="${color}" stroke-width="${BAND_WIDTH + 0.4}" fill="none"/>`;
  }).join("");

  const cloudX = 100 - MIDDLE_RADIUS;
  const cloud = CLOUD_PUFFS.map(
    ([offsetX, offsetY, radius]) => `<circle cx="${cloudX + offsetX}" cy="${97 + offsetY}" r="${radius}"/>`
  ).join("");

  return `
    <svg viewBox="0 0 200 100" aria-hidden="true">
      <g opacity="0.7">${bands}</g>
      <g fill="#ffffff" opacity="0.95">${cloud}</g>
    </svg>`;
}

export function startRainbow({ burst }) {
  const rainbow = document.createElement("div");
  rainbow.className = "rainbow decoration";
  rainbow.innerHTML = rainbowMarkup();
  document.body.append(rainbow);

  const pot = document.createElement("button");
  pot.type = "button";
  pot.className = "pot-of-gold decoration";
  pot.setAttribute("aria-label", "Pot of gold");
  pot.style.left = `calc(${(POT_POSITION * 100).toFixed(1)}% - 35px)`;
  pot.innerHTML = POT_SVG;
  document.body.append(pot);

  function showerCoins(coinCount) {
    const potBox = pot.getBoundingClientRect();
    burst(potBox.left + potBox.width / 2, potBox.top + potBox.height * 0.3, {
      pieceCount: coinCount,
      power: 13,
      shapes: ["coin"]
    });
  }

  pot.addEventListener("click", () => showerCoins(40));

  return {
    onJoin(clickCount) {
      showerCoins(40 + Math.min(clickCount * 8, 80));
    }
  };
}
