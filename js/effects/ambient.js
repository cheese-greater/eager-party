// Seasonal particles drifting behind the page: snow, glitter, hearts, clovers, petals, leaves, bats.
//
// A theme turns this on with an `ambient` setting:
//   mode     "fall" drifts down, "rise" floats up, "fly" zips sideways with a bob
//   density  pixels of window width per particle, so a bigger number means fewer particles
//   glyphs   emoji to scatter; leave it out for round dots instead
//   colors   colors for the dots (white when left out)
//   twinkle  dots pulse in brightness, like glitter
//
// Particles also shy away from the mouse: snow swirls aside, and bats scatter.

import { keepCanvasSized } from "./canvas.js";
import { pickRandom, randomBetween } from "./random.js";

const MAX_GLYPHS = 40;
const MAX_DOTS = 140;

// How close (in px) the mouse has to get to push a particle, and how hard it pushes in each mode.
const POINTER_REACH = 120;
const PUSH_STRENGTH = { fall: 0.8, rise: 0.8, fly: 1.4 };
// How much of a push carries over to the next frame, so pushed particles coast to a stop.
const PUSH_CARRY = 0.92;

const MOVES = {
  fall(particle, time, width, height) {
    particle.y += particle.speed;
    particle.x += Math.sin(time / 1500 + particle.phase) * 0.5;
    if (particle.y > height + 30) {
      particle.y = -30;
      particle.x = Math.random() * width;
    }
  },

  rise(particle, time, width, height) {
    particle.y -= particle.speed;
    particle.x += Math.sin(time / 1200 + particle.phase) * 0.6;
    if (particle.y < -30) {
      particle.y = height + 30;
      particle.x = Math.random() * width;
    }
  },

  fly(particle, time, width) {
    particle.x += particle.speed * 1.6 * particle.direction;
    particle.y += Math.sin(time / 260 + particle.phase) * 0.8;
    if (particle.x > width + 40) particle.x = -40;
    if (particle.x < -40) particle.x = width + 40;
  }
};

export function startAmbientParticles(canvas, settings) {
  const context = canvas.getContext("2d");
  keepCanvasSized(canvas, context);

  const move = MOVES[settings.mode];
  const maxParticles = settings.glyphs ? MAX_GLYPHS : MAX_DOTS;
  const particleCount = Math.round(Math.min(maxParticles, innerWidth / settings.density));
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    size: settings.glyphs ? randomBetween(14, 28) : randomBetween(1, 4),
    speed: randomBetween(0.3, 1.4),
    phase: Math.random() * Math.PI * 2,
    tilt: Math.random() * Math.PI * 2,
    tiltSpeed: randomBetween(-0.015, 0.015),
    direction: Math.random() < 0.5 ? -1 : 1,
    glyph: settings.glyphs ? pickRandom(settings.glyphs) : null,
    color: settings.colors ? pickRandom(settings.colors) : "#ffffff",
    pushX: 0,
    pushY: 0
  }));

  // Far off screen until the mouse shows up (and again once it leaves the window).
  const pointer = { x: -1000, y: -1000 };
  addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  document.documentElement.addEventListener("pointerleave", () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });

  function shooFromPointer(particle) {
    const awayX = particle.x - pointer.x;
    const awayY = particle.y - pointer.y;
    const distance = Math.hypot(awayX, awayY);
    if (distance > 0 && distance < POINTER_REACH) {
      const push = (1 - distance / POINTER_REACH) * PUSH_STRENGTH[settings.mode];
      particle.pushX += (awayX / distance) * push;
      particle.pushY += (awayY / distance) * push;
    }
    particle.x += particle.pushX;
    particle.y += particle.pushY;
    particle.pushX *= PUSH_CARRY;
    particle.pushY *= PUSH_CARRY;
  }

  function drawFrame(time) {
    context.clearRect(0, 0, innerWidth, innerHeight);
    for (const particle of particles) {
      move(particle, time, innerWidth, innerHeight);
      shooFromPointer(particle);
      particle.tilt += particle.tiltSpeed;
      if (particle.glyph) {
        // Falling and rising glyphs rock side to side; flying ones stay level.
        drawGlyph(context, particle, settings.mode !== "fly");
      } else {
        const opacity = settings.twinkle ? 0.45 + 0.4 * Math.sin(time / 250 + particle.phase) : 0.85;
        drawDot(context, particle, opacity);
      }
    }
    requestAnimationFrame(drawFrame);
  }

  requestAnimationFrame(drawFrame);
}

function drawGlyph(context, particle, rocks) {
  context.save();
  context.globalAlpha = 0.85;
  context.translate(particle.x, particle.y);
  if (rocks) context.rotate(Math.sin(particle.tilt) * 0.6);
  context.font = `${particle.size}px sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(particle.glyph, 0, 0);
  context.restore();
}

function drawDot(context, particle, opacity) {
  context.save();
  context.globalAlpha = opacity;
  context.fillStyle = particle.color;
  context.beginPath();
  context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
  context.fill();
  context.restore();
}
