// The join button beats like a heart (lub-dub), faster the closer the mouse gets.

const SLOWEST_BEAT_SECONDS = 1.3; // mouse far away
const FASTEST_BEAT_SECONDS = 0.45; // mouse right on top of it
// Only a few speeds, so the beat doesn't stutter by restarting on every tiny mouse move.
const SPEED_STEPS = 4;

export function startHeartbeat({ joinButton, prefersReducedMotion }) {
  if (prefersReducedMotion) return {};
  joinButton.classList.add("heartbeat");
  let currentStep = 0;

  return {
    onApproach(closeness) {
      const step = Math.round(closeness * SPEED_STEPS);
      if (step === currentStep) return;
      currentStep = step;
      const secondsPerBeat = SLOWEST_BEAT_SECONDS - (SLOWEST_BEAT_SECONDS - FASTEST_BEAT_SECONDS) * (step / SPEED_STEPS);
      joinButton.style.setProperty("--beat-duration", `${secondsPerBeat}s`);
    }
  };
}
