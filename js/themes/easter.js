import { startEggHunt } from "../effects/egg-hunt.js";
import { INK_OUTLINE } from "./hat-shapes.js";

export const easter = {
  title: "eager.party 🐣",
  away: "Come back!! 🐣🥺",
  messages: [
    "Oh! You're here! Happy Easter!!",
    "I've been awake since sunrise. The egg hunt starts at noon.",
    "I dyed four hundred eggs. The kitchen is purple now.",
    "I hid the eggs in March. I forgot where.",
    "I already ate the chocolate bunny's ears. And the rest of him.",
    "I've been wearing these bunny ears for three days.",
    "There's a basket with your name on it. I wrote it on myself.",
    "I've been hiding behind this bush for an hour. My legs are asleep."
  ],
  idle: "Find the party",
  near: ["Over here!", "Over here!!", "OVER HERE!!!", "Hop, hop, over here!"],
  clicked: "You found it!!",
  replies: [
    { clicks: 1, text: "YOU FOUND IT. Golden egg status: you." },
    { clicks: 2, text: "AGAIN?? You're a natural egg hunter." },
    { clicks: 3, text: "OK, I'm crying into my jelly beans." },
    { clicks: 5, text: "Best egg hunt in history. Ask anyone." },
    { clicks: 8, text: "You've been promoted to head of basket operations." },
    { clicks: 12, text: "I'm down to the weird jelly bean flavors now." },
    { clicks: 20, text: "The Easter Bunny called. He wants tips from you." }
  ],
  pleas: [
    "But there are still eggs out there!",
    "I haven't even found the golden one!",
    "OK, but take some jelly beans for the road 🍬",
    "Guess I'll just keep hunting, then.",
    "Fine. (I hid one in your pocket.)"
  ],
  extraDefinition: "(seasonal) Starting the egg hunt before anyone has finished hiding the eggs.",
  guests: "Guests: 1\u00A0(you!!), I\u00A0found you first",
  footer: "The party started early. So did the egg hunt.",
  colors: ["#ffb3c6", "#c9f0d6", "#fff4b8", "#d7c8ff", "#bfe6ff", "#ff8fab"],
  confettiShapes: ["egg", "circle", "paper"],
  bigDayName: "Easter",
  ambient: { mode: "fall", glyphs: ["🌸", "🌼", "🥚"], density: 34 },
  effects: [startEggHunt],
  hat:
    `<g transform="rotate(-10 34 44)">` +
    `<ellipse cx="34" cy="38" rx="12" ry="34" fill="#fffdf6" ${INK_OUTLINE}/>` +
    `<ellipse cx="34" cy="40" rx="5" ry="24" fill="#ffb3c6"/>` +
    `</g>` +
    `<g transform="rotate(12 66 44)">` +
    `<ellipse cx="66" cy="38" rx="12" ry="34" fill="#fffdf6" ${INK_OUTLINE}/>` +
    `<ellipse cx="66" cy="40" rx="5" ry="24" fill="#ffb3c6"/>` +
    `</g>` +
    `<rect x="12" y="66" width="76" height="10" rx="5" fill="#ffb3c6" ${INK_OUTLINE}/>`
};
