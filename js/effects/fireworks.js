// Fireworks: rockets streak up from the bottom of the window and burst into glowing sparks.
// They play behind the page on their own canvas, and every click of the join button
// launches a volley across the sky.

import { keepCanvasSized } from "./canvas.js";
import { pickRandom, randomBetween } from "./random.js";

const ROCKET_GRAVITY = 0.12;
const ROCKET_COLOR = "#ffe8a3";
const SPARK_GRAVITY = 0.045;
const SPARK_DRAG = 0.975;
// How much of the previous frame is erased each frame; smaller numbers leave longer trails.
const TRAIL_FADE = 0.18;

export function startFireworks({ colors, prefersReducedMotion }) {
  if (prefersReducedMotion) return {};

  const canvas = document.createElement("canvas");
  canvas.className = "decoration";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const context = canvas.getContext("2d");
  keepCanvasSized(canvas, context);

  const rockets = [];
  const sparks = [];
  let nextLaunchAt = 0;

  function launchRocket(fromX = innerWidth * randomBetween(0.1, 0.9)) {
    const startY = innerHeight + 10;
    const burstY = innerHeight * randomBetween(0.08, 0.4);
    rockets.push({
      x: fromX,
      y: startY,
      velocityX: randomBetween(-0.8, 0.8),
      // Exactly the upward speed that gravity brings to a stop at burstY, where it explodes.
      velocityY: -Math.sqrt(2 * ROCKET_GRAVITY * (startY - burstY)),
      color: pickRandom(colors)
    });
  }

  function explode(rocket) {
    const sparkCount = Math.round(randomBetween(60, 100));
    const isRing = Math.random() < 0.3;
    const power = randomBetween(2.5, 4.5);

    for (let index = 0; index < sparkCount; index++) {
      // Rings send evenly spaced sparks out at one speed; the rest fill a whole ball of sparks.
      const angle = isRing ? (index / sparkCount) * Math.PI * 2 : Math.random() * Math.PI * 2;
      const speed = isRing ? power : power * Math.sqrt(Math.random());
      sparks.push({
        x: rocket.x,
        y: rocket.y,
        velocityX: Math.cos(angle) * speed,
        velocityY: Math.sin(angle) * speed,
        size: randomBetween(1.4, 2.4),
        color: Math.random() < 0.15 ? "#fffdf6" : rocket.color,
        age: 0,
        lifespan: randomBetween(55, 95)
      });
    }
  }

  function sparkleBehind(rocket) {
    sparks.push({
      x: rocket.x,
      y: rocket.y,
      velocityX: randomBetween(-0.3, 0.3),
      velocityY: randomBetween(0, 0.6),
      size: 1.2,
      color: ROCKET_COLOR,
      age: 0,
      lifespan: randomBetween(12, 24)
    });
  }

  function fadePreviousFrame() {
    if (!rockets.length && !sparks.length) {
      // Nothing in the sky: wipe it fully, since fading never quite reaches zero.
      context.clearRect(0, 0, innerWidth, innerHeight);
      return;
    }
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = `rgba(0, 0, 0, ${TRAIL_FADE})`;
    context.fillRect(0, 0, innerWidth, innerHeight);
  }

  function drawDot(x, y, radius, color, opacity) {
    context.globalAlpha = opacity;
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function moveRockets() {
    for (let index = rockets.length - 1; index >= 0; index--) {
      const rocket = rockets[index];
      rocket.velocityY += ROCKET_GRAVITY;
      rocket.x += rocket.velocityX;
      rocket.y += rocket.velocityY;

      if (rocket.velocityY >= 0) {
        rockets.splice(index, 1);
        explode(rocket);
        continue;
      }
      if (Math.random() < 0.6) sparkleBehind(rocket);
      drawDot(rocket.x, rocket.y, 2.2, ROCKET_COLOR, 1);
    }
  }

  function moveSparks() {
    for (let index = sparks.length - 1; index >= 0; index--) {
      const spark = sparks[index];
      spark.age++;
      if (spark.age >= spark.lifespan) {
        sparks.splice(index, 1);
        continue;
      }
      spark.velocityX *= SPARK_DRAG;
      spark.velocityY = spark.velocityY * SPARK_DRAG + SPARK_GRAVITY;
      spark.x += spark.velocityX;
      spark.y += spark.velocityY;

      const lifeLeft = 1 - spark.age / spark.lifespan;
      // Dying sparks flicker.
      if (lifeLeft < 0.4 && Math.random() < 0.3) continue;
      drawDot(spark.x, spark.y, spark.size, spark.color, lifeLeft);
    }
  }

  function drawFrame(time) {
    if (time >= nextLaunchAt) {
      launchRocket();
      if (Math.random() < 0.3) launchRocket();
      nextLaunchAt = time + randomBetween(600, 1700);
    }

    fadePreviousFrame();
    // Additive blending, so overlapping sparks glow brighter.
    context.globalCompositeOperation = "lighter";
    moveRockets();
    moveSparks();
    context.globalCompositeOperation = "source-over";
    context.globalAlpha = 1;

    requestAnimationFrame(drawFrame);
  }

  requestAnimationFrame(drawFrame);

  return {
    onJoin(clickCount) {
      const rocketCount = Math.min(2 + clickCount, 8);
      for (let index = 0; index < rocketCount; index++) {
        const spreadX = innerWidth * ((index + 0.5) / rocketCount);
        setTimeout(() => launchRocket(spreadX + randomBetween(-30, 30)), index * 140);
      }
    }
  };
}
