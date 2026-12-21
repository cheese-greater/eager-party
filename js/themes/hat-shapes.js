// Shared pieces for drawing theme hats. Hats are SVG shapes in a 100 x 80 viewBox,
// perched on the first letter of the title.

export const INK_OUTLINE = 'stroke="#1b1035" stroke-width="4" stroke-linejoin="round"';

// Points for a five-pointed star centered on (centerX, centerY), for an SVG <polygon>.
export function starPoints(centerX, centerY, outerRadius, innerRadius = outerRadius * 0.4) {
  const points = [];
  for (let corner = 0; corner < 10; corner++) {
    const radius = corner % 2 === 0 ? outerRadius : innerRadius;
    const angle = -Math.PI / 2 + (corner * Math.PI) / 5;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return points.join(" ");
}
