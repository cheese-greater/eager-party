import { startBallDrop, upcomingYear } from "../effects/ball-drop.js";
import { INK_OUTLINE, starPoints } from "./hat-shapes.js";

const year = upcomingYear();

export const newYear = {
  title: "eager.party 🥂",
  away: "Come back!! 🥂🥺",
  messages: [
    "Oh! You're here! Happy New Year!! Is it midnight yet?",
    "I started the countdown at noon. 43,200... 43,199...",
    "I've practiced dropping the ball all week. I'm great at dropping the ball.",
    `I've been writing ${year} on everything since July.`,
    "The bubbly has been on ice since Christmas.",
    "I already made my resolution: show up early. Nailed it.",
    "I've been wearing this party hat since last New Year's.",
    "I've been holding this noisemaker since lunch. Toot!"
  ],
  idle: "Drop the ball",
  near: ["Ten!", "Five!!", "THREE!!!", "Two, one, me, me, me!"],
  clicked: "Happy New Year!!",
  replies: [
    { clicks: 1, text: "YOU DROPPED THE BALL. In the best possible way." },
    { clicks: 2, text: "AGAIN?? Midnight comes twice for you." },
    { clicks: 3, text: "OK, I'm crying into my sparkling cider." },
    { clicks: 5, text: `Best New Year's ever. ${year} is already a classic.` },
    { clicks: 8, text: "You've been promoted to official ball dropper." },
    { clicks: 12, text: "I'm out of noisemakers. Toot. (That was me.)" },
    { clicks: 20, text: "You've rung in so many years, you're basically from the future." }
  ],
  pleas: [
    "But it's almost midnight!",
    "Who's going to count down with me?!",
    "OK, but take a party hat for the road 🥳",
    "Guess I'll just count down by myself, then.",
    "Fine. (See you next year. So, like, soon.)"
  ],
  extraDefinition: "(seasonal) Starting the New Year's countdown at noon, just to be safe.",
  guests: "Guests: 1\u00A0(you!!), my\u00A0midnight\u00A0buddy",
  footer: "The party started early. So did the countdown.",
  colors: ["#ffd166", "#f4e4ba", "#c0c4dd", "#fffdf6", "#b8860b", "#8f7cff"],
  confettiShapes: ["star", "circle", "paper"],
  bigDayName: String(year),
  ambient: { mode: "fall", density: 12, colors: ["#ffd166", "#f4e4ba", "#ffffff"], twinkle: true },
  hat:
    `<polygon points="18,70 50,4 82,70" fill="#ffd166" ${INK_OUTLINE}/>` +
    `<polygon points="${starPoints(50, 26, 6)}" fill="#fffdf6"/>` +
    `<polygon points="${starPoints(40, 46, 6)}" fill="#8f7cff"/>` +
    `<polygon points="${starPoints(62, 54, 6)}" fill="#ff8fab"/>` +
    `<rect x="12" y="64" width="76" height="12" rx="6" fill="#c0c4dd" ${INK_OUTLINE}/>` +
    `<circle cx="50" cy="7" r="8" fill="#fffdf6" ${INK_OUTLINE}/>`,
  effects: [startBallDrop]
};
