import { startRainbow } from "../effects/rainbow.js";
import { INK_OUTLINE } from "./hat-shapes.js";

export const stPatrick = {
  title: "eager.party 🍀",
  away: "Come back!! 🍀🥺",
  messages: [
    "Oh! You're here! Top o' the morning!!",
    "I've been saying \"top o' the morning\" since 6 a.m. It's evening.",
    "I've been wearing green all week. Zero pinches.",
    "I went looking for a four-leaf clover. I found nine.",
    "I followed the rainbow. It ended here. It's you.",
    "I dyed everything green. The dog is green now.",
    "I've practiced my jig for a month. You're about to see it.",
    "I've been waiting at the end of the rainbow since breakfast."
  ],
  idle: "Find the pot of gold",
  near: ["Lucky me!", "Lucky me!!", "LUCKY ME!!!", "Pick me, pick me!"],
  clicked: "You found it!!",
  replies: [
    { clicks: 1, text: "YOU FOUND IT. The pot of gold was you!!" },
    { clicks: 2, text: "AGAIN?? The luck is strong with this one." },
    { clicks: 3, text: "OK, I'm crying into my green milkshake." },
    { clicks: 5, text: "Luckiest party ever. It's science." },
    { clicks: 8, text: "You've been promoted to chief clover inspector." },
    { clicks: 12, text: "I'm out of gold coins. Please accept this chocolate one." },
    { clicks: 20, text: "You used up all of my luck. No regrets." }
  ],
  pleas: [
    "But you're my lucky charm!",
    "I haven't even done my jig yet!",
    "OK, but take a clover for the road 🍀",
    "Guess I'll just wait at the end of the rainbow, then.",
    "Fine. (May the road rise to meet you.)"
  ],
  extraDefinition: "(seasonal) Wearing green a full week early, just to be extra un-pinchable.",
  guests: "Guests: 1\u00A0(you!!), luckiest count ever",
  footer: "The party started early. So did the parade.",
  colors: ["#1f8a3c", "#2ea043", "#9be564", "#f2c14e", "#fffdf6", "#0b6e2e"],
  confettiShapes: ["clover", "clover", "coin", "paper"],
  bigDayName: "St. Patrick's Day",
  ambient: { mode: "fall", glyphs: ["🍀", "☘️"], density: 34 },
  effects: [startRainbow],
  hat:
    `<rect x="6" y="60" width="88" height="14" rx="7" fill="#1f8a3c" ${INK_OUTLINE}/>` +
    `<rect x="22" y="10" width="56" height="54" rx="4" fill="#1f8a3c" ${INK_OUTLINE}/>` +
    `<rect x="22" y="42" width="56" height="12" fill="#1b1035"/>` +
    `<rect x="41" y="40" width="18" height="16" rx="2" fill="none" stroke="#f2c14e" stroke-width="4"/>`
};
