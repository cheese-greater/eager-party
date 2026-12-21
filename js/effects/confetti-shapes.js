// Confetti shapes. Each draws one piece centered on (0, 0), about `size` pixels across, in the fill
// and stroke color already set. The confetti code moves, spins and flips them.
// A theme picks its mix with `confettiShapes`; listing a shape twice makes it twice as common.

// A bat silhouette as points from -0.5 to 0.5 across: ears, then the left wing, body and right wing.
const BAT_OUTLINE = [
  [-0.06, -0.3], [-0.03, -0.18], [-0.2, -0.24], [-0.5, -0.12], [-0.4, 0.02], [-0.3, -0.02],
  [-0.2, 0.1], [-0.1, 0.04], [0, 0.18], [0.1, 0.04], [0.2, 0.1], [0.3, -0.02], [0.4, 0.02],
  [0.5, -0.12], [0.2, -0.24], [0.03, -0.18], [0.06, -0.3], [0, -0.22]
];

export const CONFETTI_SHAPES = {
  paper(context, size) {
    context.fillRect(-size * 0.35, -size / 2, size * 0.7, size);
  },

  circle(context, size) {
    context.beginPath();
    context.arc(0, 0, size * 0.4, 0, Math.PI * 2);
    context.fill();
  },

  star(context, size) {
    context.beginPath();
    for (let corner = 0; corner < 10; corner++) {
      const radius = corner % 2 === 0 ? size / 2 : size / 5;
      const angle = -Math.PI / 2 + (corner * Math.PI) / 5;
      context.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    context.closePath();
    context.fill();
  },

  heart(context, size) {
    context.beginPath();
    context.moveTo(0, size * 0.45);
    context.bezierCurveTo(-size * 0.65, 0, -size * 0.45, -size * 0.55, 0, -size * 0.22);
    context.bezierCurveTo(size * 0.45, -size * 0.55, size * 0.65, 0, 0, size * 0.45);
    context.fill();
  },

  snowflake(context, size) {
    context.lineWidth = Math.max(1.5, size / 7);
    context.lineCap = "round";
    context.beginPath();
    for (let arm = 0; arm < 3; arm++) {
      const angle = (arm * Math.PI) / 3;
      const reachX = (Math.cos(angle) * size) / 2;
      const reachY = (Math.sin(angle) * size) / 2;
      context.moveTo(-reachX, -reachY);
      context.lineTo(reachX, reachY);
    }
    context.stroke();
  },

  clover(context, size) {
    const leafRadius = size * 0.24;
    context.beginPath();
    for (let leaf = 0; leaf < 3; leaf++) {
      const angle = -Math.PI / 2 + (leaf * Math.PI * 2) / 3;
      const leafX = Math.cos(angle) * leafRadius;
      const leafY = Math.sin(angle) * leafRadius;
      context.moveTo(leafX + leafRadius, leafY);
      context.arc(leafX, leafY, leafRadius, 0, Math.PI * 2);
    }
    context.fill();
    context.lineWidth = Math.max(1.5, size / 9);
    context.beginPath();
    context.moveTo(0, 0);
    context.quadraticCurveTo(size * 0.1, size * 0.3, size * 0.25, size * 0.5);
    context.stroke();
  },

  // Coins are always gold, whatever color they are handed.
  coin(context, size) {
    context.fillStyle = "#f2c14e";
    context.beginPath();
    context.arc(0, 0, size / 2, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#b8860b";
    context.lineWidth = Math.max(1.2, size / 9);
    context.beginPath();
    context.arc(0, 0, size * 0.32, 0, Math.PI * 2);
    context.stroke();
  },

  egg(context, size) {
    context.beginPath();
    context.ellipse(0, 0, size * 0.36, size * 0.48, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "rgba(255, 255, 255, 0.85)";
    context.lineWidth = Math.max(1.2, size / 9);
    context.beginPath();
    context.moveTo(-size * 0.34, 0);
    context.lineTo(size * 0.34, 0);
    context.stroke();
  },

  leaf(context, size) {
    context.beginPath();
    context.moveTo(0, -size / 2);
    context.quadraticCurveTo(size * 0.5, 0, 0, size / 2);
    context.quadraticCurveTo(-size * 0.5, 0, 0, -size / 2);
    context.fill();
    context.strokeStyle = "rgba(0, 0, 0, 0.25)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(0, -size * 0.4);
    context.lineTo(0, size * 0.5);
    context.stroke();
  },

  bat(context, size) {
    const wingspan = size * 1.5;
    context.beginPath();
    for (const [x, y] of BAT_OUTLINE) context.lineTo(x * wingspan, y * wingspan);
    context.closePath();
    context.fill();
  }
};
