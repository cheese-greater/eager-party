// Small helpers for the randomness every effect needs.

export function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

export function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}
