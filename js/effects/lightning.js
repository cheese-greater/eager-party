// Every so often lightning flickers across the sky behind the page, with a jagged forked bolt.
// The join button calls down a strike too (at most one every few seconds).
// Off entirely for visitors who ask for reduced motion, since flashing is exactly what that is for.

import { randomBetween } from "./random.js";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const STRIKE_MILLISECONDS = 750;
const MIN_MILLISECONDS_BETWEEN_STRIKES = 3000;

// Two flashes, as real lightning often does (and well under the three-flashes-a-second safety limit).
const FLICKER = [
  { opacity: 0 },
  { opacity: 1, offset: 0.08 },
  { opacity: 0.15, offset: 0.22 },
  { opacity: 0.8, offset: 0.32 },
  { opacity: 0 }
];

// A zigzag of points heading down from (startX, startY) until it reaches endY.
function zigzagDown(startX, startY, endY) {
  const points = [[startX, startY]];
  let x = startX;
  let y = startY;
  while (y < endY) {
    x += randomBetween(-35, 35);
    y += randomBetween(25, 60);
    points.push([x, y]);
  }
  return points;
}

function asPolylinePoints(points) {
  return points.map(([x, y]) => `${x.toFixed(0)},${y.toFixed(0)}`).join(" ");
}

export function startLightning({ prefersReducedMotion }) {
  if (prefersReducedMotion) return {};

  const flash = document.createElement("div");
  flash.className = "lightning-flash decoration";
  const bolt = document.createElementNS(SVG_NAMESPACE, "svg");
  bolt.setAttribute("class", "lightning-bolt decoration");
  bolt.setAttribute("aria-hidden", "true");
  document.body.append(flash, bolt);

  let lastStrikeAt = 0;
  let nextStrike;

  function strike() {
    lastStrikeAt = Date.now();
    bolt.setAttribute("viewBox", `0 0 ${innerWidth} ${innerHeight}`);
    const trunk = zigzagDown(innerWidth * randomBetween(0.1, 0.9), 0, innerHeight * randomBetween(0.3, 0.55));
    const [forkX, forkY] = trunk[Math.floor(trunk.length / 2)];
    const fork = zigzagDown(forkX, forkY, forkY + innerHeight * 0.15);
    bolt.innerHTML = `
      <polyline points="${asPolylinePoints(trunk)}" stroke-width="3.5"/>
      <polyline points="${asPolylinePoints(fork)}" stroke-width="2"/>`;

    // The whole sky only lights up faintly; the bolt itself flashes at full strength.
    const faintFlicker = FLICKER.map((frame) => ({ ...frame, opacity: frame.opacity * 0.45 }));
    flash.animate(faintFlicker, { duration: STRIKE_MILLISECONDS });
    bolt.animate(FLICKER, { duration: STRIKE_MILLISECONDS });

    clearTimeout(nextStrike);
    nextStrike = setTimeout(strike, randomBetween(15000, 35000));
  }

  nextStrike = setTimeout(strike, randomBetween(5000, 10000));

  return {
    onJoin() {
      if (Date.now() - lastStrikeAt > MIN_MILLISECONDS_BETWEEN_STRIKES) strike();
    }
  };
}
