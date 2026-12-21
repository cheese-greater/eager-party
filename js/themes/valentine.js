import { startCupidArrows } from "../effects/cupid-arrow.js";
import { startHeartbeat } from "../effects/heartbeat.js";
import { INK_OUTLINE } from "./hat-shapes.js";

export const valentine = {
  title: "eager.party 💘",
  away: "Come back!! 💔",
  messages: [
    "Oh! You're here! Will you be my valentine??",
    "I made you a card. It's mostly glitter. So much glitter.",
    "I've been practicing heart hands since January.",
    "I bought the chocolates early. I ate the chocolates early.",
    "I wrote you a poem. It rhymes \"party\" with \"party.\"",
    "I've been checking the mailbox every five minutes.",
    "I already picked out matching outfits. Is that weird?",
    "These roses were fresh when I started waiting."
  ],
  idle: "Be my valentine?",
  near: ["Choose me!", "Choose me!!", "CHOOSE ME!!!", "Me, me, me! 💕"],
  clicked: "YES!! 💖",
  replies: [
    { clicks: 1, text: "YOU SAID YES. I'm framing this moment." },
    { clicks: 2, text: "AGAIN?? Is this love??" },
    { clicks: 3, text: "OK, I'm crying into the chocolate box." },
    { clicks: 5, text: "Best Valentine's Day ever, and it's not close." },
    { clicks: 8, text: "You've been promoted to Cupid's assistant." },
    { clicks: 12, text: "The glitter is everywhere now. Worth it." },
    { clicks: 20, text: "OK, you win Valentine's Day. I'll make you a trophy." }
  ],
  pleas: [
    "But I made you a card 🥺",
    "It has GLITTER on it!",
    "OK, but take a chocolate for the road 🍫",
    "Guess I'll just hold these roses, then.",
    "Fine. (I'll save you a heart-shaped cookie.)"
  ],
  extraDefinition: "(seasonal) Mailing your valentine on February 1, just to be safe.",
  guests: "Guests: 1\u00A0(you!!), the only one I asked",
  footer: "The party started early. So did my crush on you.",
  colors: ["#ff4d6d", "#ff8fab", "#c9184a", "#fffdf6", "#ffb3c6", "#e5383b"],
  confettiShapes: ["heart", "heart", "paper"],
  bigDayName: "Valentine's Day",
  ambient: { mode: "rise", glyphs: ["💕", "💖", "💗"], density: 30 },
  effects: [startHeartbeat, startCupidArrows],
  hat: `<path d="M50 74 C10 46 14 10 36 12 C44 13 50 22 50 26 C50 22 56 13 64 12 C86 10 90 46 50 74 Z" fill="#e5383b" ${INK_OUTLINE}/>`
};
