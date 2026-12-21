// A spider lowers itself on a thread from the top of the window, dangles for a while, and climbs
// back up, then tries again somewhere else. It is shy: when the mouse (or a tap) gets close, it
// scurries straight back up. The join button sends it down right away.

import { randomBetween } from "./random.js";

// In milliseconds.
const DURATIONS = { lowering: 3500, dangling: 6000, climbing: 2500, fleeing: 450 };
const SHY_DISTANCE = 130; // px from the spider at which it bolts
const SPIDER_SIZE = 44;
// The thread is tied on at the top of the spider's head, this far down its drawing.
const HEAD_TOP = 11;

const SPIDER_SVG = `
  <g class="spider-legs" fill="none" stroke="#ff7518" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 21 L9 13 L3 17"/>
    <path d="M18 24 L7 21 L2 27"/>
    <path d="M18 27 L7 29 L3 36"/>
    <path d="M19 30 L10 36 L7 43"/>
  </g>
  <g class="spider-legs right" fill="none" stroke="#ff7518" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M26 21 L35 13 L41 17"/>
    <path d="M26 24 L37 21 L42 27"/>
    <path d="M26 27 L37 29 L41 36"/>
    <path d="M25 30 L34 36 L37 43"/>
  </g>
  <ellipse cx="22" cy="28" rx="8" ry="9.5" fill="#2a0f45" stroke="#ff7518" stroke-width="2"/>
  <circle cx="22" cy="16" r="5.5" fill="#2a0f45" stroke="#ff7518" stroke-width="2"/>
  <circle cx="20" cy="15.5" r="1.6" fill="#ffe156"/>
  <circle cx="24" cy="15.5" r="1.6" fill="#ffe156"/>`;

function easeOut(progress) {
  return 1 - (1 - progress) ** 3;
}

function easeIn(progress) {
  return progress ** 3;
}

export function startSpider({ prefersReducedMotion }) {
  const spider = document.createElement("div");
  spider.className = "spider decoration";
  spider.setAttribute("aria-hidden", "true");
  spider.innerHTML = `
    <div class="spider-thread"></div>
    <svg class="spider-body" viewBox="0 0 44 44">${SPIDER_SVG}</svg>`;
  document.body.append(spider);
  const thread = spider.querySelector(".spider-thread");
  const body = spider.querySelector(".spider-body");

  // How far below the top of the window the spider hangs, in px (0 is just out of sight above it).
  let dropLength = 0;
  function hangAt(length) {
    dropLength = length;
    thread.style.height = `${length + HEAD_TOP}px`;
    body.style.transform = `translateY(${length}px)`;
  }

  // Spiders keep to the sides of the window, where there is the most room around the page.
  function moveToNewSpot() {
    const share = Math.random() < 0.5 ? randomBetween(0.04, 0.18) : randomBetween(0.82, 0.96);
    spider.style.left = `${innerWidth * share - SPIDER_SIZE / 2}px`;
  }

  if (prefersReducedMotion) {
    moveToNewSpot();
    hangAt(innerHeight * 0.25);
    return {};
  }

  let phase;
  function beginPhase(name, duration, targetLength) {
    phase = { name, duration, targetLength, startLength: dropLength, startedAt: performance.now() };
  }

  function waitAtTop() {
    moveToNewSpot();
    beginPhase("waiting", randomBetween(4000, 9000), 0);
  }

  function lower() {
    beginPhase("lowering", DURATIONS.lowering, innerHeight * randomBetween(0.25, 0.5));
  }

  function phaseAfter(finishedName) {
    if (finishedName === "waiting") lower();
    else if (finishedName === "lowering") beginPhase("dangling", DURATIONS.dangling, dropLength);
    else if (finishedName === "dangling") beginPhase("climbing", DURATIONS.climbing, 0);
    else waitAtTop();
  }

  function update() {
    const elapsed = performance.now() - phase.startedAt;
    const progress = Math.min(elapsed / phase.duration, 1);
    const distance = phase.targetLength - phase.startLength;

    if (phase.name === "lowering") hangAt(phase.startLength + distance * easeOut(progress));
    else if (phase.name === "dangling") hangAt(phase.targetLength + Math.sin(elapsed / 500) * 6);
    else if (phase.name === "climbing") hangAt(phase.startLength + distance * easeIn(progress));
    else if (phase.name === "fleeing") hangAt(phase.startLength + distance * easeOut(progress));

    if (progress === 1) phaseAfter(phase.name);
    requestAnimationFrame(update);
  }

  function fleeIfClose(event) {
    if (phase.name !== "lowering" && phase.name !== "dangling") return;
    const bodyBox = body.getBoundingClientRect();
    const centerX = bodyBox.left + bodyBox.width / 2;
    const centerY = bodyBox.top + bodyBox.height / 2;
    if (Math.hypot(event.clientX - centerX, event.clientY - centerY) < SHY_DISTANCE) {
      beginPhase("fleeing", DURATIONS.fleeing, 0);
    }
  }
  addEventListener("pointermove", fleeIfClose);
  addEventListener("pointerdown", fleeIfClose);

  waitAtTop();
  requestAnimationFrame(update);

  return {
    onJoin() {
      if (phase.name === "waiting") lower();
    }
  };
}
