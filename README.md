<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/halloween.jpg">
  <img src="docs/screenshots/normal.jpg" width="760" alt="eager.party: a giant title with hopping letters, a dictionary card defining eager, and a Join the party button">
</picture>

<sub>Psst: switch GitHub to dark mode and this picture turns into Halloween. 🎃</sub>

# eager.party

**A party that is extremely excited you showed up.**

[![dependencies: 0](https://img.shields.io/badge/dependencies-0-5ee7a0?style=for-the-badge)](#run-it-locally)
[![build step: none](https://img.shields.io/badge/build_step-none-5ab8ff?style=for-the-badge)](#run-it-locally)
[![confetti: 40 lbs](https://img.shields.io/badge/confetti-40_lbs-ff5fa2?style=for-the-badge)](#what-is-this)
[![chill: 0%](https://img.shields.io/badge/chill-0%25-b46bff?style=for-the-badge)](#trying-to-leave)
[![sound: vetoed](https://img.shields.io/badge/sound-vetoed-ffe156?style=for-the-badge)](#roadmap)

</div>

> [!NOTE]
> This party is a joke. The eagerness is not.

## Contents

- [What is this](#what-is-this)
- [The themes](#the-themes)
- [Things to poke](#things-to-poke)
- [How long you've been here](#how-long-youve-been-here)
- [Trying to leave](#trying-to-leave)
- [Run it locally](#run-it-locally)
- [Deploy it](#deploy-it)
- [If you block JavaScript](#if-you-block-javascript)
- [The cookie](#the-cookie)
- [The nerdy bits](#the-nerdy-bits)
- [Roadmap](#roadmap)
- [Party favors](#party-favors)
- [This README is also a Markdown demo](#this-readme-is-also-a-markdown-demo)

---

## What is this

**eager.party** is a one-page website that is thrilled (maybe too thrilled) that you came. It types at you. It has a button that begs. It bought forty pounds of confetti[^confetti] for you specifically. It shows up ~~fashionably late~~ forty-five minutes early and helps set up the chairs.

```diff
- Arrive fashionably late
+ Arrive forty-five minutes early and help set up the chairs
- Play it cool
+ RSVP to your own party. Twice.
```

The guest counter says *"Guests: 1 (you!!), I counted twice"*, which makes the official party math $1 + 1 = 1$.

```mermaid
pie title Where the effort went
    "Confetti" : 30
    "Begging you to stay" : 25
    "Making a turkey walk" : 15
    "Landing the ball drop at exactly midnight" : 15
    "Roasting people who block JavaScript" : 14
    "Actual party planning" : 1
```

## The themes

The party changes outfits for the holidays. It picks the theme from your local date before the page even draws, so you never see the wrong colors first. Outside the holidays it counts down to the next one: *"4 more sleeps until Christmas!! Not that I'm counting."*

```mermaid
gantt
    title The party's year (2027)
    dateFormat YYYY-MM-DD
    axisFormat %b
    todayMarker off
    section Winter
    New Year's 🥂       : 2027-01-01, 6d
    Valentine's 💘      : 2027-02-01, 14d
    section Spring
    St. Patrick's 🍀    : 2027-03-14, 4d
    Easter 🐣           : 2027-03-28, 8d
    section Summer
    Fourth of July 🎆   : 2027-07-01, 4d
    section Fall
    Halloween 🎃        : 2027-10-01, 31d
    Thanksgiving 🦃     : 2027-11-01, 28d
    section Winter again
    Christmas 🎄        : 2027-12-01, 25d
    New Year's 🥂       : 2027-12-26, 6d
```

|     | Theme          | When                          | The button says      | The big show                                                           |
| :-: | -------------- | ----------------------------- | -------------------- | ---------------------------------------------------------------------- |
| 🎉  | Default        | Every other day               | Join the party       | Balloons. Click them to pop them.                                      |
| 🎄  | Christmas      | Dec 1 to Dec 25               | Unwrap the party     | String lights that chase, and snow that slowly piles up on the card    |
| 🥂  | New Year's     | Dec 26 to Jan 6               | Drop the ball        | A ball drop. On Dec 31 it lands at your actual midnight.               |
| 💘  | Valentine's    | Feb 1 to Feb 14               | Be my valentine?     | A button whose heart races as you get close, and Cupid's arrows        |
| 🍀  | St. Patrick's  | Mar 14 to Mar 17              | Find the pot of gold | A rainbow, with a pot of gold that showers coins                       |
| 🐣  | Easter         | Easter Sunday, plus a week    | Find the party       | Six hidden eggs. One is golden.                                        |
| 🎆  | Fourth of July | Jul 1 to Jul 4                | Light the fuse       | Fireworks                                                              |
| 🎃  | Halloween      | All of October                | Enter if you dare    | A shy spider and lightning                                             |
| 🦃  | Thanksgiving   | Nov 1 to the Sunday after     | Grab a plate         | A turkey parade. Poke one and it gobbles (in a speech bubble).         |

Every seasonal theme also gets a hat on the first letter, its own confetti shapes (snowflakes, hearts, clovers, coins, bats, leaves), and its own lines.

> [!TIP]
> Can't wait for a holiday? Neither can the party. Add `?theme=` and a theme name to the address to preview it, like `?theme=halloween`. The names are `normal`, `christmas`, `newyear`, `valentine`, `stpatrick`, `easter`, `fourthofjuly`, `halloween` and `thanksgiving`.

<details>
<summary><b>See all nine outfits</b></summary>
<br>

|     |     |     |
| :-: | :-: | :-: |
| <img src="docs/screenshots/normal.jpg" alt="Default theme"><br><sub>Default</sub> | <img src="docs/screenshots/christmas.jpg" alt="Christmas theme"><br><sub>Christmas</sub> | <img src="docs/screenshots/newyear.jpg" alt="New Year's theme"><br><sub>New Year's</sub> |
| <img src="docs/screenshots/valentine.jpg" alt="Valentine's theme"><br><sub>Valentine's</sub> | <img src="docs/screenshots/stpatrick.jpg" alt="St. Patrick's theme"><br><sub>St. Patrick's</sub> | <img src="docs/screenshots/easter.jpg" alt="Easter theme"><br><sub>Easter</sub> |
| <img src="docs/screenshots/fourthofjuly.jpg" alt="Fourth of July theme"><br><sub>Fourth of July</sub> | <img src="docs/screenshots/halloween.jpg" alt="Halloween theme"><br><sub>Halloween</sub> | <img src="docs/screenshots/thanksgiving.jpg" alt="Thanksgiving theme"><br><sub>Thanksgiving</sub> |

</details>

## Things to poke

- **Click anywhere** that isn't a button. Confetti.
- **Move toward the join button.** It stretches toward you: *"Pick me!"*, *"PICK ME!!!"*, *"Oh, oh, oh, me, me, me!"*
- **Click it.** Then keep clicking. The replies escalate at 1, 2, 3, 5, 8, 12 and 20 clicks, and at 20 you're running the party.
- **Switch to another tab.** The tab title begs you to come back. Come back and it throws you a confetti welcome.
- **During Easter**, look around. There are Easter eggs. Literally.

## How long you've been here

The visit timer starts counting the moment you arrive, and it gets emotional about it.

```mermaid
timeline
    title The visit timer
    10 seconds : Already a legend
    30 seconds : I'm naming a snack after you
    1 minute : A whole minute?? I'm framing this
    5 minutes : You're basically family
    15 minutes : OK, you live here now. I made up the guest room
```

## Trying to leave

> [!WARNING]
> The **Leave the party** button does not let you leave the party.

```mermaid
sequenceDiagram
    actor You
    participant Leave as Leave the party button
    participant Tab as The tab title
    You->>Leave: click
    Leave-->>You: Are you sure?
    You->>Leave: click
    Leave-->>You: Like, really sure?
    You->>Leave: click
    Leave-->>You: OK, but take a snack for the road 🧁
    You->>Leave: click
    Leave-->>You: Guess I'll just wait here, then.
    You->>Leave: click
    Leave-->>You: Fine. (I'm still at the door, though.) 🎉
    Note over You,Leave: You are still at the party. There is no code for leaving.
    You->>Tab: switch to another tab
    Tab-->>You: Come back!! 🥺
    You->>Tab: come back
    Tab-->>You: YOU'RE BACK!! 🎉 (plus 80 pieces of confetti)
```

To actually leave, press <kbd>Ctrl</kbd> + <kbd>W</kbd>. The party will be at the door when you get back.

## Run it locally

It's plain files: no install, no build, no `node_modules`. The scripts are ES modules, though, and browsers won't load those from a double-clicked file, so serve the folder:

```bash
npx serve .                  # then open http://localhost:3000
python -m http.server 8000   # or this, then open http://localhost:8000
```

Files always come from the network first, so a plain refresh (<kbd>F5</kbd>) shows your changes.

## Deploy it

1. Drag the folder into Cloudflare Pages.
2. There is no step 2.

> [!IMPORTANT]
> There is no build step and no `package.json`. We talked about it. The party doesn't need one.

## If you block JavaScript

You get roasted.

> You turned off JavaScript. At a party.
>
> That's like showing up and standing in the doorway with your coat on. Are you a cop? You have to tell me if you're a cop.

<details>
<summary><b>See the whole roast</b></summary>
<br>
<img src="docs/screenshots/no-javascript.jpg" width="760" alt="The page with JavaScript off: the title, and a card roasting the visitor for turning off JavaScript">
</details>

## The cookie

> [!CAUTION]
> This site sets a cookie that looks exactly like an analytics tracker.

<details>
<summary><b>It's fine. Click for the truth.</b></summary>
<br>

| Name                 | Value                                                                         | Kept for |
| -------------------- | ----------------------------------------------------------------------------- | -------- |
| `_eager_tracking_id` | `EP1.2.1234567890.this-cookie-does-nothing.I-put-it-here-because-it's-funny` | 400 days |

The value is dressed up like a real analytics ID, and 400 days is the longest a browser will keep a cookie, which is exactly what a real tracker would ask for. But nothing ever reads it and it knows nothing about you. It's there because it's funny. People who block JavaScript don't even get one, and the roast makes sure to tell them.

</details>

## The nerdy bits

<details>
<summary><b>What's where</b></summary>

```text
eager-party/
├── index.html              the whole page
├── sw.js                   offline support, with no file list to maintain
├── manifest.webmanifest    makes it installable as an app
├── css/
│   ├── party.css           layout and the default look
│   ├── themes.css          seasonal colors
│   ├── no-javascript.css   only loaded for the roast
│   └── effects/            one stylesheet per seasonal show
├── js/
│   ├── pick-theme.js       picks today's theme before the first paint
│   ├── main.js             everything else
│   ├── themes/             one file per theme: lines, colors, hat, shows
│   └── effects/            confetti, fireworks, the turkey and friends
├── icons/
└── docs/screenshots/       the pictures in this README
```

</details>

<details>
<summary><b>What happens when the page loads</b></summary>

```mermaid
flowchart LR
    pickTheme["pick-theme.js<br/>picks today's theme"] --> firstPaint["The page draws<br/>in the theme's colors"]
    firstPaint --> mainScript["main.js arrives"]
    mainScript --> bouncingTitle["The title starts hopping<br/>and puts on its hat"]
    mainScript --> statusLine["The status line<br/>starts typing"]
    mainScript --> seasonalShow["The seasonal show starts"]
    mainScript --> serviceWorker["The service worker saves<br/>every file for offline"]
```

</details>

<details>
<summary><b>How it works offline</b></summary>

There's no list of files to keep up to date. The page tells the service worker which files it loaded, and the worker keeps a copy of each.

```mermaid
sequenceDiagram
    participant Page
    participant Worker as Service worker
    participant Cache
    Page->>Worker: here's every file I just loaded
    Worker->>Cache: keep a copy of each one
    Note over Page,Cache: Later, with no internet
    Page->>Worker: I need /js/main.js
    Worker->>Cache: network's down, got a copy?
    Cache-->>Worker: here you go
    Worker-->>Page: the party never stops
```

</details>

<details>
<summary><b>The Halloween spider's whole life</b></summary>

```mermaid
stateDiagram-v2
    direction LR
    [*] --> waiting
    waiting --> lowering: after 4 to 9 seconds, or when you click Enter if you dare
    lowering --> dangling
    dangling --> climbing
    climbing --> waiting: scuttles to a new spot
    lowering --> fleeing: your mouse gets within 130px
    dangling --> fleeing: your mouse gets within 130px
    fleeing --> waiting
```

</details>

<details>
<summary><b>How the party knows when Easter is</b></summary>

Easter is the first Sunday after the church's estimate of the first full moon from March 21 on. This is the Anonymous Gregorian algorithm (Meeus/Jones/Butcher), with its one-letter variables named for what they hold, the same as in `js/pick-theme.js`:

```math
\begin{aligned}
\text{yearInMoonCycle} &= \text{year} \bmod 19 \\
\text{century} &= \lfloor \text{year} / 100 \rfloor \\
\text{yearInCentury} &= \text{year} \bmod 100 \\
\text{centuryLeapCycles} &= \lfloor \text{century} / 4 \rfloor \\
\text{centuryInLeapCycle} &= \text{century} \bmod 4 \\
\text{moonDriftFineTuning} &= \lfloor (\text{century} + 8) / 25 \rfloor \\
\text{moonDrift} &= \lfloor (\text{century} - \text{moonDriftFineTuning} + 1) / 3 \rfloor \\
\text{daysToFullMoon} &= (19 \cdot \text{yearInMoonCycle} + \text{century} - \text{centuryLeapCycles} - \text{moonDrift} + 15) \bmod 30 \\
\text{leapYearsInCentury} &= \lfloor \text{yearInCentury} / 4 \rfloor \\
\text{yearInLeapCycle} &= \text{yearInCentury} \bmod 4 \\
\text{daysToSunday} &= (32 + 2 \cdot \text{centuryInLeapCycle} + 2 \cdot \text{leapYearsInCentury} - \text{daysToFullMoon} - \text{yearInLeapCycle}) \bmod 7 \\
\text{lateEasterCorrection} &= \lfloor (\text{yearInMoonCycle} + 11 \cdot \text{daysToFullMoon} + 22 \cdot \text{daysToSunday}) / 451 \rfloor \\
\text{Easter Sunday} &= \text{March } (22 + \text{daysToFullMoon} + \text{daysToSunday} - 7 \cdot \text{lateEasterCorrection})
\end{aligned}
```

March 32 means April 1, and so on.

</details>

<details>
<summary><b>Add a theme</b></summary>

1. Write `js/themes/<name>.js`. Copy a similar theme and change the words.
2. Register it in `js/themes/index.js`, which also lists every field a theme can set.
3. Add its name, dates and big day in `js/pick-theme.js`.
4. Add its colors in `css/themes.css`.
5. If it has a new effect with its own stylesheet, link the stylesheet in `index.html`.

```js
// js/themes/groundhog-day.js
export const groundhogDay = {
  title: "eager.party 🦫", // There's no groundhog emoji. This is a beaver. Don't tell him.
  idle: "See your shadow",
  messages: [
    "Oh! You're here! Again!! Just like yesterday!!",
    "I've been up since 6 a.m. Again."
  ]
  // ...and the rest of the fields from js/themes/index.js
};
```

</details>

## Roadmap

- [x] Confetti. So much confetti.
- [x] Nine themes, each with its own show
- [x] A ball drop that lands at your real midnight
- [x] A turkey
- [x] Works offline, because the party never stops
- [x] Roast people who block JavaScript
- [x] A cookie that does nothing
- [ ] Sound (vetoed: *"no sound though"*)
- [ ] Letting you leave

## Party favors

### A party hat

Take one. Drag it around to spin it.

```stl
solid party_hat
  facet normal 0.908 0.181 0.378
    outer loop
      vertex 10 0 0
      vertex 9.239 3.827 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 9.239 3.827 0
      vertex 10 0 0
    endloop
  endfacet
  facet normal 0.77 0.514 0.378
    outer loop
      vertex 9.239 3.827 0
      vertex 7.071 7.071 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 7.071 7.071 0
      vertex 9.239 3.827 0
    endloop
  endfacet
  facet normal 0.514 0.77 0.378
    outer loop
      vertex 7.071 7.071 0
      vertex 3.827 9.239 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 3.827 9.239 0
      vertex 7.071 7.071 0
    endloop
  endfacet
  facet normal 0.181 0.908 0.378
    outer loop
      vertex 3.827 9.239 0
      vertex 0 10 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 0 10 0
      vertex 3.827 9.239 0
    endloop
  endfacet
  facet normal -0.181 0.908 0.378
    outer loop
      vertex 0 10 0
      vertex -3.827 9.239 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -3.827 9.239 0
      vertex 0 10 0
    endloop
  endfacet
  facet normal -0.514 0.77 0.378
    outer loop
      vertex -3.827 9.239 0
      vertex -7.071 7.071 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -7.071 7.071 0
      vertex -3.827 9.239 0
    endloop
  endfacet
  facet normal -0.77 0.514 0.378
    outer loop
      vertex -7.071 7.071 0
      vertex -9.239 3.827 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -9.239 3.827 0
      vertex -7.071 7.071 0
    endloop
  endfacet
  facet normal -0.908 0.181 0.378
    outer loop
      vertex -9.239 3.827 0
      vertex -10 0 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -10 0 0
      vertex -9.239 3.827 0
    endloop
  endfacet
  facet normal -0.908 -0.181 0.378
    outer loop
      vertex -10 0 0
      vertex -9.239 -3.827 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -9.239 -3.827 0
      vertex -10 0 0
    endloop
  endfacet
  facet normal -0.77 -0.514 0.378
    outer loop
      vertex -9.239 -3.827 0
      vertex -7.071 -7.071 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -7.071 -7.071 0
      vertex -9.239 -3.827 0
    endloop
  endfacet
  facet normal -0.514 -0.77 0.378
    outer loop
      vertex -7.071 -7.071 0
      vertex -3.827 -9.239 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex -3.827 -9.239 0
      vertex -7.071 -7.071 0
    endloop
  endfacet
  facet normal -0.181 -0.908 0.378
    outer loop
      vertex -3.827 -9.239 0
      vertex 0 -10 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 0 -10 0
      vertex -3.827 -9.239 0
    endloop
  endfacet
  facet normal 0.181 -0.908 0.378
    outer loop
      vertex 0 -10 0
      vertex 3.827 -9.239 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 3.827 -9.239 0
      vertex 0 -10 0
    endloop
  endfacet
  facet normal 0.514 -0.77 0.378
    outer loop
      vertex 3.827 -9.239 0
      vertex 7.071 -7.071 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 7.071 -7.071 0
      vertex 3.827 -9.239 0
    endloop
  endfacet
  facet normal 0.77 -0.514 0.378
    outer loop
      vertex 7.071 -7.071 0
      vertex 9.239 -3.827 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 9.239 -3.827 0
      vertex 7.071 -7.071 0
    endloop
  endfacet
  facet normal 0.908 -0.181 0.378
    outer loop
      vertex 9.239 -3.827 0
      vertex 10 0 0
      vertex 0 0 24
    endloop
  endfacet
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 10 0 0
      vertex 9.239 -3.827 0
    endloop
  endfacet
  facet normal -0.577 0.577 0.577
    outer loop
      vertex -1.367 2.212 25.56
      vertex -2.212 0 26.927
      vertex 0 1.367 27.772
    endloop
  endfacet
  facet normal 0 0.934 0.357
    outer loop
      vertex -1.367 2.212 25.56
      vertex 0 1.367 27.772
      vertex 1.367 2.212 25.56
    endloop
  endfacet
  facet normal 0 0.934 -0.357
    outer loop
      vertex -1.367 2.212 25.56
      vertex 1.367 2.212 25.56
      vertex 0 1.367 23.348
    endloop
  endfacet
  facet normal -0.577 0.577 -0.577
    outer loop
      vertex -1.367 2.212 25.56
      vertex 0 1.367 23.348
      vertex -2.212 0 24.193
    endloop
  endfacet
  facet normal -0.934 0.357 0
    outer loop
      vertex -1.367 2.212 25.56
      vertex -2.212 0 24.193
      vertex -2.212 0 26.927
    endloop
  endfacet
  facet normal 0.577 0.577 0.577
    outer loop
      vertex 1.367 2.212 25.56
      vertex 0 1.367 27.772
      vertex 2.212 0 26.927
    endloop
  endfacet
  facet normal -0.357 0 0.934
    outer loop
      vertex 0 1.367 27.772
      vertex -2.212 0 26.927
      vertex 0 -1.367 27.772
    endloop
  endfacet
  facet normal -0.934 -0.357 0
    outer loop
      vertex -2.212 0 26.927
      vertex -2.212 0 24.193
      vertex -1.367 -2.212 25.56
    endloop
  endfacet
  facet normal -0.357 0 -0.934
    outer loop
      vertex -2.212 0 24.193
      vertex 0 1.367 23.348
      vertex 0 -1.367 23.348
    endloop
  endfacet
  facet normal 0.577 0.577 -0.577
    outer loop
      vertex 0 1.367 23.348
      vertex 1.367 2.212 25.56
      vertex 2.212 0 24.193
    endloop
  endfacet
  facet normal 0.577 -0.577 0.577
    outer loop
      vertex 1.367 -2.212 25.56
      vertex 2.212 0 26.927
      vertex 0 -1.367 27.772
    endloop
  endfacet
  facet normal 0 -0.934 0.357
    outer loop
      vertex 1.367 -2.212 25.56
      vertex 0 -1.367 27.772
      vertex -1.367 -2.212 25.56
    endloop
  endfacet
  facet normal 0 -0.934 -0.357
    outer loop
      vertex 1.367 -2.212 25.56
      vertex -1.367 -2.212 25.56
      vertex 0 -1.367 23.348
    endloop
  endfacet
  facet normal 0.577 -0.577 -0.577
    outer loop
      vertex 1.367 -2.212 25.56
      vertex 0 -1.367 23.348
      vertex 2.212 0 24.193
    endloop
  endfacet
  facet normal 0.934 -0.357 0
    outer loop
      vertex 1.367 -2.212 25.56
      vertex 2.212 0 24.193
      vertex 2.212 0 26.927
    endloop
  endfacet
  facet normal 0.357 0 0.934
    outer loop
      vertex 0 -1.367 27.772
      vertex 2.212 0 26.927
      vertex 0 1.367 27.772
    endloop
  endfacet
  facet normal -0.577 -0.577 0.577
    outer loop
      vertex -1.367 -2.212 25.56
      vertex 0 -1.367 27.772
      vertex -2.212 0 26.927
    endloop
  endfacet
  facet normal -0.577 -0.577 -0.577
    outer loop
      vertex 0 -1.367 23.348
      vertex -1.367 -2.212 25.56
      vertex -2.212 0 24.193
    endloop
  endfacet
  facet normal 0.357 0 -0.934
    outer loop
      vertex 2.212 0 24.193
      vertex 0 -1.367 23.348
      vertex 0 1.367 23.348
    endloop
  endfacet
  facet normal 0.934 0.357 0
    outer loop
      vertex 2.212 0 26.927
      vertex 2.212 0 24.193
      vertex 1.367 2.212 25.56
    endloop
  endfacet
endsolid party_hat
```

### The other ball drop

The famous ball drops in Times Square. It drops straight down, so on a map it's a single dot. Very anticlimactic.

```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "The Times Square ball",
        "drops": "Every New Year's Eve at midnight",
        "eager.party's ball drops": "At your midnight, wherever you are"
      },
      "geometry": { "type": "Point", "coordinates": [-73.9865, 40.7564] }
    }
  ]
}
```

## This README is also a Markdown demo

<details>
<summary><b>Everything GitHub Markdown did on this page</b></summary>
<br>

| Feature | Syntax | Where |
| --- | --- | --- |
| Pictures that follow light or dark mode | `<picture>` with `prefers-color-scheme` | The top |
| Badges | images from shields.io | The top |
| Centered content | `<div align="center">` | The top |
| Alerts | `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]` | All over |
| Links to headings | `[text](#heading-name)` | Contents |
| Strikethrough | `~~text~~` | What is this |
| Diff highlighting | `` ```diff `` | What is this |
| Inline math | `$1 + 1 = 1$` | What is this |
| Footnotes | `[^name]` | What is this |
| Pie chart | `` ```mermaid `` with `pie` | What is this |
| Gantt chart | `` ```mermaid `` with `gantt` | The themes |
| Tables with alignment | `:-:` in the divider row | The themes |
| Collapsible sections | `<details>` and `<summary>` | All over |
| Timeline | `` ```mermaid `` with `timeline` | How long you've been here |
| Sequence diagrams | `` ```mermaid `` with `sequenceDiagram` | Trying to leave |
| Keyboard keys | `<kbd>Ctrl</kbd>` | Trying to leave |
| Flowchart | `` ```mermaid `` with `flowchart` | The nerdy bits |
| State diagram | `` ```mermaid `` with `stateDiagram-v2` | The nerdy bits |
| Math blocks | `` ```math `` | The nerdy bits |
| Task lists | `- [x]` and `- [ ]` | Roadmap |
| 3D models | `` ```stl `` | Party favors |
| Maps | `` ```geojson `` | Party favors |
| Emoji shortcodes | `:tada:` | The very bottom |
| Small text | `<sub>` | The very bottom |

</details>

---

<div align="center">
<sub>:tada: :confetti_ball: :balloon: The party started early. Obviously. :balloon: :confetti_ball: :tada:</sub>
</div>

[^confetti]: It's pixels. But it's a lot of pixels.
