// Every theme the party knows, keyed by the name pick-theme.js puts on <html data-theme>.
//
// To add a theme:
//   1. Write js/themes/<name>.js (copy a similar theme and change the words).
//   2. Register it below.
//   3. Add its name, dates and big day in js/pick-theme.js.
//   4. Add its colors in css/themes.css.
//   5. If it has a new effect with its own stylesheet, link the stylesheet in index.html.
//
// What a theme can set (the first block is required, the rest is optional):
//   title            tab title
//   away             tab title while the visitor is looking at another tab
//   messages         status lines typed out under the title, in order, on repeat
//   idle             join button label while the pointer is far away
//   near             join button labels as the pointer gets closer, last one closest
//   clicked          join button label after the first click
//   replies          { clicks, text }: shown under the button once the click count reaches `clicks`
//   pleas            leave button labels, one per click
//   colors           confetti colors
//
//   confettiShapes   confetti shapes to mix (see js/effects/confetti-shapes.js); plain paper if left out
//   bigDayName       how the countdown names the big day ("Christmas", "the Fourth of July")
//   extraDefinition  one more definition for the dictionary card
//   guests           replacement text for the guest count
//   footer           replacement footer text
//   ambient          particles drifting behind the page (see js/effects/ambient.js)
//   hat              SVG shapes for the hat on the first letter (see js/themes/hat-shapes.js); every
//                    seasonal theme has one, and css/party.css leaves room above the title for it
//   effects          seasonal shows to start, like the ball drop. Each is a function that gets
//                    { burst, prefersReducedMotion, joinButton, announce(text) } and may return hooks:
//                      onJoin(clickCount)     the join button was clicked
//                      onApproach(closeness)  the mouse moved; 0 is far from the join button, 1 on top of it

import { christmas } from "./christmas.js";
import { easter } from "./easter.js";
import { fourthOfJuly } from "./fourth-of-july.js";
import { halloween } from "./halloween.js";
import { newYear } from "./new-year.js";
import { normal } from "./normal.js";
import { stPatrick } from "./st-patrick.js";
import { thanksgiving } from "./thanksgiving.js";
import { valentine } from "./valentine.js";

export const THEMES = {
  normal,
  christmas,
  newyear: newYear,
  valentine,
  stpatrick: stPatrick,
  easter,
  fourthofjuly: fourthOfJuly,
  halloween,
  thanksgiving
};
