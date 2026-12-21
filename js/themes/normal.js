import { startBalloons } from "../effects/balloons.js";

export const normal = {
  title: "eager.party 🎉",
  away: "Come back!! 🥺",
  messages: [
    "Oh! You're here! Already?? Amazing!!",
    "I started the party early. Like, really early.",
    "The snacks have been out since Tuesday.",
    "I practiced saying hi. Hi!! HI!",
    "The DJ has been warming up for six hours.",
    "I RSVP'd to my own party. Twice.",
    "This is the best moment of my life. No big deal.",
    "I've been standing by the door this whole time."
  ],
  idle: "Join the party",
  near: ["Pick me!", "Pick me!!", "PICK ME!!!", "Oh, oh, oh, me, me, me!"],
  clicked: "You're in!!",
  replies: [
    { clicks: 1, text: "YOU CLICKED IT. I've been rehearsing this moment." },
    { clicks: 2, text: "AGAIN?? You're as eager as I am." },
    { clicks: 3, text: "OK, I'm crying a little." },
    { clicks: 5, text: "Best party ever. No contest." },
    { clicks: 8, text: "You've been promoted to co-host." },
    { clicks: 12, text: "Running low on confetti. Kidding, I bought forty pounds of it." },
    { clicks: 20, text: "You're running this party now. I'll go get snacks." }
  ],
  pleas: [
    "Are you sure?",
    "Like, really sure?",
    "OK, but take a snack for the road 🧁",
    "Guess I'll just wait here, then.",
    "Fine. (I'm still at the door, though.)"
  ],
  colors: ["#ff5fa2", "#ffe156", "#5ee7a0", "#5ab8ff", "#b46bff", "#ff8a3d", "#1b1035"],
  confettiShapes: ["paper", "paper", "circle", "star"],
  effects: [startBalloons]
};
