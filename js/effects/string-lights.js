// A string of Christmas lights swagged across the top of the window. The bulbs twinkle on their own,
// and every click of the join button sends a chase of light running down the string.

const BULB_COLORS = ["#ff4d5e", "#3ddc84", "#ffd166", "#5ab8ff", "#ff9f1c"];
const SWAG_WIDTH = 180; // roughly how far apart the hooks holding the wire are, in px
const SWAG_DEPTH = 24; // how far the wire sags between hooks, in px
const BULBS_PER_SWAG = 5;
const WIRE_TOP = 4;
const CHASE_STEP_MILLISECONDS = 35; // delay between neighboring bulbs as a chase runs down the string

// A point partway along a quadratic curve (progress 0 is the start, 1 the end), on one axis.
function pointOnCurve(start, control, end, progress) {
  const remaining = 1 - progress;
  return remaining * remaining * start + 2 * remaining * progress * control + progress * progress * end;
}

function strandMarkup(width) {
  const swagCount = Math.max(2, Math.round(width / SWAG_WIDTH));
  const swagWidth = width / swagCount;
  // A quadratic curve only dips halfway to its control point, so the control sits twice as deep.
  const controlY = WIRE_TOP + SWAG_DEPTH * 2;

  let wire = `M0 ${WIRE_TOP}`;
  let bulbs = "";
  let bulbIndex = 0;
  for (let swag = 0; swag < swagCount; swag++) {
    const startX = swag * swagWidth;
    const controlX = startX + swagWidth / 2;
    const endX = startX + swagWidth;
    wire += ` Q${controlX} ${controlY} ${endX} ${WIRE_TOP}`;

    for (let slot = 0; slot < BULBS_PER_SWAG; slot++) {
      const progress = (slot + 0.5) / BULBS_PER_SWAG;
      const bulbX = pointOnCurve(startX, controlX, endX, progress);
      const bulbY = pointOnCurve(WIRE_TOP, controlY, WIRE_TOP, progress);
      const colorIndex = bulbIndex % BULB_COLORS.length;
      bulbs += `
        <g style="--bulb-index: ${bulbIndex}" transform="translate(${bulbX.toFixed(1)} ${bulbY.toFixed(1)})">
          <circle class="bulb-glow" cy="13" r="14" fill="url(#bulb-glow-${colorIndex})"/>
          <rect x="-3.5" y="-1" width="7" height="6" rx="1.5" fill="#2e5e3a" stroke="#1b1035" stroke-width="1.5"/>
          <ellipse class="bulb-glass" cy="13" rx="5.5" ry="8.5" fill="${BULB_COLORS[colorIndex]}"
            stroke="#1b1035" stroke-width="1.5"/>
        </g>`;
      bulbIndex++;
    }
  }

  const glowGradients = BULB_COLORS.map(
    (color, index) => `
      <radialGradient id="bulb-glow-${index}">
        <stop offset="0" stop-color="${color}" stop-opacity="0.75"/>
        <stop offset="1" stop-color="${color}" stop-opacity="0"/>
      </radialGradient>`
  ).join("");

  return `
    <svg width="${width}" height="${WIRE_TOP + SWAG_DEPTH + 32}">
      <defs>${glowGradients}</defs>
      <path d="${wire}" fill="none" stroke="#1b1035" stroke-width="2.5"/>
      ${bulbs}
    </svg>`;
}

export function startStringLights({ prefersReducedMotion }) {
  const strand = document.createElement("div");
  strand.className = "string-lights decoration";
  strand.setAttribute("aria-hidden", "true");
  strand.style.setProperty("--chase-step", `${CHASE_STEP_MILLISECONDS}ms`);
  document.body.append(strand);

  function hangStrand() {
    strand.innerHTML = strandMarkup(document.documentElement.clientWidth);
  }
  hangStrand();
  addEventListener("resize", hangStrand);

  let chaseTimer;
  return {
    onJoin() {
      if (prefersReducedMotion) return;
      // Take the class off and put it back so the chase restarts, even mid-chase. Reading
      // offsetWidth in between makes the browser apply the removal before the class returns.
      strand.classList.remove("chasing");
      void strand.offsetWidth;
      strand.classList.add("chasing");

      clearTimeout(chaseTimer);
      const bulbCount = strand.querySelectorAll(".bulb-glass").length;
      chaseTimer = setTimeout(() => strand.classList.remove("chasing"), bulbCount * CHASE_STEP_MILLISECONDS + 1400);
    }
  };
}
