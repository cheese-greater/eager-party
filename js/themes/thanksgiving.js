import { startTurkeyParade } from "../effects/turkey.js";
import { INK_OUTLINE } from "./hat-shapes.js";

export const thanksgiving = {
  title: "eager.party 🦃",
  away: "Come back!! 🥧🥺",
  messages: [
    "Oh! You're here! I'm SO thankful!!",
    "The turkey's been in the oven since 4 a.m. It's fine.",
    "I'm already wearing the stretchy pants.",
    "I made four pies. I ate one to test it. Then another.",
    "I've been setting the table since Tuesday.",
    "I wrote a gratitude list. You're on it. You're the whole list.",
    "I saved you the good chair. The one that doesn't wobble.",
    "I've been holding this gravy boat by the door since noon."
  ],
  idle: "Grab a plate",
  near: ["Pass me!", "Pass me!!", "PASS ME!!!", "Gobble, gobble, me!"],
  clicked: "First slice is yours!!",
  replies: [
    { clicks: 1, text: "YOU GRABBED A PLATE. I'm so thankful I could cry." },
    { clicks: 2, text: "SECONDS?? I respect it." },
    { clicks: 3, text: "OK, I'm crying into the cranberry sauce." },
    { clicks: 5, text: "Best Thanksgiving ever. Pass it on." },
    { clicks: 8, text: "You've been promoted to head carver." },
    { clicks: 12, text: "The pie is gone. I'm making more pie." },
    { clicks: 20, text: "You've out-eaten my uncle. That's a first." }
  ],
  pleas: [
    "But there's pie!",
    "I haven't even said what I'm thankful for. (It's you.)",
    "OK, but take leftovers for the road 🥧",
    "Guess I'll just keep the gravy warm, then.",
    "Fine. (I packed you a plate anyway.)"
  ],
  extraDefinition: "(seasonal) Loosening your belt before the meal has even started.",
  guests: "Guests: 1\u00A0(you!!), but\u00A0I\u00A0set 12 places",
  footer: "The party started early. So did the pie.",
  colors: ["#c75c1e", "#f2c14e", "#7a2e0e", "#d2691e", "#fffdf6", "#9a6b0a"],
  confettiShapes: ["leaf", "leaf", "paper"],
  bigDayName: "Thanksgiving",
  ambient: { mode: "fall", glyphs: ["🍂", "🍁"], density: 32 },
  effects: [startTurkeyParade],
  hat:
    `<ellipse cx="50" cy="68" rx="46" ry="9" fill="#2a2a2a" ${INK_OUTLINE}/>` +
    `<polygon points="26,66 32,12 68,12 74,66" fill="#2a2a2a" ${INK_OUTLINE}/>` +
    `<rect x="29" y="48" width="42" height="12" fill="#4a4a4a"/>` +
    `<rect x="41" y="45" width="18" height="18" rx="2" fill="none" stroke="#d4a017" stroke-width="4"/>`
};
