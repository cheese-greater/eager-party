// Snow slowly piles up along the top edge of the dictionary card. Clicking the join button
// knocks it off in a puff of snowflakes, and it starts piling up again.

const FULL_DEPTH = 22; // px of snow once the pile is full
const SECONDS_TO_PILE_UP = 90; // how long a bare card takes to fill up

// The lumpy top of the pile, in a 100 x 20 box that gets stretched to the card's width and the pile's depth.
// It starts and ends at the bottom corners, so the pile has rounded ends.
const SNOW_OUTLINE =
  "M0 20 C1 10 5 7 9 10 Q15 2 22 9 Q28 3 35 10 Q42 1 50 9 Q56 4 63 10 Q70 2 78 9 Q85 4 91 10 C95 7 99 10 100 20";

export function startSnowPile({ burst, prefersReducedMotion }) {
  const card = document.querySelector(".card");
  const pile = document.createElement("div");
  pile.className = "snow-pile";
  pile.setAttribute("aria-hidden", "true");
  pile.innerHTML = `
    <svg viewBox="0 0 100 20" preserveAspectRatio="none">
      <path d="${SNOW_OUTLINE} Z" fill="#ffffff"/>
      <path d="${SNOW_OUTLINE}" fill="none" stroke="#1b1035" stroke-width="3" vector-effect="non-scaling-stroke"/>
    </svg>`;
  card.prepend(pile);

  if (prefersReducedMotion) {
    pile.style.height = `${FULL_DEPTH * 0.6}px`;
    return {};
  }

  function pileUp() {
    pile.style.transition = `height ${SECONDS_TO_PILE_UP}s linear`;
    pile.style.height = `${FULL_DEPTH}px`;
  }
  // Wait two frames so the empty pile gets drawn first, giving the transition a starting point.
  requestAnimationFrame(() => requestAnimationFrame(pileUp));

  return {
    onJoin() {
      // offsetHeight is the snow's own depth; the on-screen box is taller because the card is tilted.
      const depth = pile.offsetHeight;
      if (depth < 4) return;

      const pileBox = pile.getBoundingClientRect();
      const puffs = 5;
      for (let puff = 0; puff < puffs; puff++) {
        burst(pileBox.left + (pileBox.width * (puff + 0.5)) / puffs, pileBox.top + pileBox.height / 2, {
          pieceCount: Math.round(4 + depth / 2),
          power: 5,
          colors: ["#ffffff", "#e8f1ff"],
          shapes: ["snowflake", "circle"]
        });
      }
      pile.style.transition = "height 0.25s ease-out";
      pile.style.height = "0px";
      setTimeout(pileUp, 400);
    }
  };
}
