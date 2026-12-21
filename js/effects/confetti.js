// Confetti: pieces that burst out of a point, flutter, and fall.
// Drawn on the #confetti canvas, which sits in front of the page.

import { keepCanvasSized } from "./canvas.js";
import { CONFETTI_SHAPES } from "./confetti-shapes.js";
import { pickRandom, randomBetween } from "./random.js";

const GRAVITY = 0.28;
const AIR_DRAG = 0.985;
const MAX_AGE_IN_FRAMES = 400;

// Returns burst(x, y, options), which throws confetti out of (x, y). Options:
//   pieceCount  how many pieces
//   power       how hard they fly
//   colors      colors for this burst only (the theme's by default)
//   shapes      shapes for this burst only (the theme's by default), see confetti-shapes.js
export function createConfetti(canvas, { colors, shapes = ["paper"] }, prefersReducedMotion) {
  const context = canvas.getContext("2d");
  const pieces = [];
  let animating = false;
  keepCanvasSized(canvas, context);

  function drawFrame() {
    context.clearRect(0, 0, innerWidth, innerHeight);

    for (let index = pieces.length - 1; index >= 0; index--) {
      const piece = pieces[index];
      piece.velocityY += GRAVITY;
      piece.velocityX *= AIR_DRAG;
      piece.velocityY *= AIR_DRAG;
      piece.x += piece.velocityX;
      piece.y += piece.velocityY;
      piece.rotation += piece.spin;
      piece.age++;

      if (piece.y > innerHeight + 40 || piece.age > MAX_AGE_IN_FRAMES) {
        pieces.splice(index, 1);
        continue;
      }

      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      // Squashing each piece in and out makes it look like it is flipping over.
      context.scale(1, Math.abs(Math.cos(piece.age * 0.1)));
      context.fillStyle = piece.color;
      context.strokeStyle = piece.color;
      CONFETTI_SHAPES[piece.shape](context, piece.size);
      context.restore();
    }

    if (pieces.length) {
      requestAnimationFrame(drawFrame);
    } else {
      animating = false;
      context.clearRect(0, 0, innerWidth, innerHeight);
    }
  }

  return function burst(x, y, options = {}) {
    const { pieceCount = 40, power = 9 } = options;
    const burstColors = options.colors ?? colors;
    const burstShapes = options.shapes ?? shapes;
    const piecesToThrow = prefersReducedMotion ? Math.ceil(pieceCount / 4) : pieceCount;

    for (let index = 0; index < piecesToThrow; index++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = power * randomBetween(0.4, 1.2);
      const shape = pickRandom(burstShapes);
      pieces.push({
        x,
        y,
        velocityX: Math.cos(angle) * speed,
        // An extra upward kick, so bursts fountain up before they fall.
        velocityY: Math.sin(angle) * speed - power * 0.6,
        shape,
        // Plain paper scraps stay small; picture shapes need a little more room to be recognizable.
        size: shape === "paper" ? randomBetween(8, 16) : randomBetween(10, 18),
        rotation: Math.random() * Math.PI,
        spin: randomBetween(-0.2, 0.2),
        color: pickRandom(burstColors),
        age: 0
      });
    }

    if (!animating) {
      animating = true;
      requestAnimationFrame(drawFrame);
    }
  };
}
