import { startFireworks } from "../effects/fireworks.js";
import { INK_OUTLINE, starPoints } from "./hat-shapes.js";

// Brighter than the confetti colors, so the sparks stand out against the night-sky background.
const FIREWORK_COLORS = ["#ff4d5e", "#fffdf6", "#6fa8ff", "#ffd166", "#ff8fa3", "#a8c5ff"];

export const fourthOfJuly = {
  title: "eager.party 🎆",
  away: "Come back!! 🎆🥺",
  messages: [
    "Oh! You're here! Happy Fourth of July!!",
    "I've been grilling since sunrise. The burgers are very done.",
    "I lit a sparkler at breakfast. I couldn't wait.",
    "I claimed the best fireworks spot back in May.",
    "I've been wearing red, white, and blue since Memorial Day.",
    "The fireworks start at nine. I've been on this blanket since noon.",
    "I bought so many sparklers. Like, a concerning amount.",
    "I've been practicing my \"ooh\" and my \"aah\" all week."
  ],
  idle: "Light the fuse",
  near: ["Light me!", "Light me!!", "LIGHT ME!!!", "Ooh, aah, me, me, me!"],
  clicked: "Ka-BOOM!!",
  replies: [
    { clicks: 1, text: "YOU LIT IT. Best firework I've ever seen." },
    { clicks: 2, text: "AGAIN?? Grand finale energy." },
    { clicks: 3, text: "OK, I'm crying into my potato salad." },
    { clicks: 5, text: "Best Fourth ever. The neighbors are jealous." },
    { clicks: 8, text: "You've been promoted to head of fireworks." },
    { clicks: 12, text: "I'm out of sparklers. Kidding, I have a whole trunk full." },
    { clicks: 20, text: "You're the grand finale now. I'll go flip the burgers." }
  ],
  pleas: [
    "But the fireworks haven't even started!",
    "I saved you the best spot on the blanket!",
    "OK, but take a sparkler for the road 🎇",
    "Guess I'll just ooh and aah by myself, then.",
    "Fine. (I'll save you a hot dog.)"
  ],
  extraDefinition: "(seasonal) Setting up your lawn chair for the fireworks at 9 a.m.",
  guests: "Guests: 1\u00A0(you!!), I\u00A0saved you the best spot",
  footer: "The party started early. So did the fireworks.",
  colors: ["#e63946", "#fffdf6", "#1d3557", "#457bff", "#ffd166", "#a8c5ff"],
  confettiShapes: ["star", "star", "paper"],
  bigDayName: "the Fourth of July",
  // An Uncle Sam top hat: red and white stripes, a blue band with a star, and a blue brim.
  hat:
    `<rect x="22" y="8" width="56" height="56" rx="4" fill="#fffdf6"/>` +
    `<rect x="29" y="8" width="8" height="40" fill="#e63946"/>` +
    `<rect x="46" y="8" width="8" height="40" fill="#e63946"/>` +
    `<rect x="63" y="8" width="8" height="40" fill="#e63946"/>` +
    `<rect x="22" y="46" width="56" height="16" fill="#1d3557"/>` +
    `<polygon points="${starPoints(50, 54.5, 6.5)}" fill="#fffdf6"/>` +
    `<rect x="22" y="8" width="56" height="56" rx="4" fill="none" ${INK_OUTLINE}/>` +
    `<rect x="6" y="62" width="88" height="12" rx="6" fill="#1d3557" ${INK_OUTLINE}/>`,
  effects: [(page) => startFireworks({ ...page, colors: FIREWORK_COLORS })]
};
