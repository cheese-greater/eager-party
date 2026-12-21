import { startLightning } from "../effects/lightning.js";
import { startSpider } from "../effects/spider.js";

export const halloween = {
  title: "eager.party 🎃",
  away: "Come back!! 👻",
  messages: [
    "BOO! Oh no, sorry. I'm just really excited you're here.",
    "I've been in costume since September.",
    "I carved forty pumpkins. I couldn't wait.",
    "I already ate all the candy. I bought more. I ate that too.",
    "The haunted house is ready. The ghosts are also very eager.",
    "I've been practicing my spooky laugh. Mwahaha!! (Sorry.)",
    "I made you a costume. It's a sheet with eyeholes.",
    "I've been lurking by the door. In a friendly way."
  ],
  idle: "Enter if you dare",
  near: ["Boo!", "Boo!!", "BOO!!!", "Boo, it's me!"],
  clicked: "You survived!!",
  replies: [
    { clicks: 1, text: "YOU DARED. The ghosts are clapping (silently, since they're ghosts)." },
    { clicks: 2, text: "AGAIN?? You're braver than my skeleton." },
    { clicks: 3, text: "OK, I'm crying into the candy bowl." },
    { clicks: 5, text: "Spookiest party ever. The ghosts agree." },
    { clicks: 8, text: "You've been promoted to head ghoul." },
    { clicks: 12, text: "I'm down to the raisins now. Sorry." },
    { clicks: 20, text: "Even the skeleton is impressed, and he's seen everything." }
  ],
  pleas: [
    "But the haunting just started!",
    "The ghosts haven't even said hi yet!",
    "OK, but take some candy for the road 🍬",
    "Guess I'll just haunt this spot, then.",
    "Fine. (I'll be under your bed if you need me.)"
  ],
  extraDefinition: "(seasonal) Wearing your costume for the entire month of October.",
  guests: "Guests: 1\u00A0(you!!), plus a few ghosts",
  footer: "The party started early. So did the haunting.",
  colors: ["#ff7518", "#3b1060", "#9be564", "#1b1035", "#fffdf6", "#ffb347"],
  confettiShapes: ["bat", "paper", "circle"],
  bigDayName: "Halloween",
  ambient: { mode: "fly", glyphs: ["🦇", "🦇", "👻"], density: 60 },
  effects: [startSpider, startLightning],
  // A witch hat with an orange outline instead of the usual ink, so it shows on the dark background.
  hat:
    `<ellipse cx="50" cy="66" rx="46" ry="9" fill="#5a2a8c" stroke="#ff7518" stroke-width="4"/>` +
    `<path d="M28 64 L58 6 Q62 0 66 8 L72 64 Z" fill="#7a3fb0" stroke="#ff7518" stroke-width="4" stroke-linejoin="round"/>` +
    `<rect x="29" y="52" width="43" height="9" fill="#ff7518"/>`
};
