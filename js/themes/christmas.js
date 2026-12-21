import { startSnowPile } from "../effects/snow-pile.js";
import { startStringLights } from "../effects/string-lights.js";
import { INK_OUTLINE } from "./hat-shapes.js";

export const christmas = {
  title: "eager.party 🎄",
  away: "Come back!! 🎄🥺",
  messages: [
    "Oh! You're here! Merry Christmas!!",
    "I've been up since 3 a.m. The presents aren't even out yet.",
    "I shook every present. I know it's socks. I love socks.",
    "The cookies for Santa? I ate them. I was too excited.",
    "I've been singing carols since Halloween. No regrets.",
    "The tree went up in October. It's fine. It's thriving.",
    "I already wrapped your present. And unwrapped it. And rewrapped it.",
    "I've been sitting by the fireplace since noon."
  ],
  idle: "Unwrap the party",
  near: ["Unwrap me!", "Unwrap me!!", "UNWRAP ME!!!", "Ho, ho, ho, me, me, me!"],
  clicked: "Merry Christmas!!",
  replies: [
    { clicks: 1, text: "YOU UNWRAPPED IT. Turns out the present was you." },
    { clicks: 2, text: "AGAIN?? You're worse than I am on Christmas morning." },
    { clicks: 3, text: "OK, I'm crying into the eggnog." },
    { clicks: 5, text: "Best Christmas party ever. I'm calling it." },
    { clicks: 8, text: "You've been promoted to head elf." },
    { clicks: 12, text: "I still have so much wrapping paper left. So much." },
    { clicks: 20, text: "You're in charge of Christmas now. I'll go make the hot cocoa." }
  ],
  pleas: [
    "But it's Christmas!!",
    "I haven't even hung the stockings yet!",
    "OK, but take a cookie for the road 🍪",
    "Guess I'll just wait by the tree, then.",
    "Fine. (I left the porch light on for you.)"
  ],
  extraDefinition: "(seasonal) Opening one present on Christmas Eve, just to check it's still there.",
  guests: "Guests: 1\u00A0(you!!), I\u00A0checked the list twice",
  footer: "The party started early. So did Christmas. (I put the tree up in October.)",
  colors: ["#c8102e", "#e23a4f", "#1f7a3a", "#2e9e55", "#d4a017", "#fffdf6"],
  confettiShapes: ["snowflake", "star", "paper"],
  bigDayName: "Christmas",
  ambient: { mode: "fall", density: 8 },
  effects: [startStringLights, startSnowPile],
  hat:
    `<polygon points="10,62 84,12 64,62" fill="#d61f3c" ${INK_OUTLINE}/>` +
    `<rect x="2" y="56" width="76" height="18" rx="9" fill="#fffdf6" ${INK_OUTLINE}/>` +
    `<circle cx="86" cy="12" r="10" fill="#fffdf6" ${INK_OUTLINE}/>`
};
