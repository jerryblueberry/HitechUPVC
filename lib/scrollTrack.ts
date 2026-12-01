/**
 * Shared scroll→motion tracker for the door sequence (live 3D + offline scrub).
 *
 * Continuous input: exponential damp with a gap-scaled lambda so the pose
 * stays locked to the finger without popping.
 * Discontinuities (re-entry, tab resume, layout swap, long frame gaps): snap
 * so the sequence resumes on the correct step instead of mushing through path.
 */

export const SCROLL_SETTLE = 1e-3;
/** Idle track — Apple-style lock to the finger. */
export const SCROLL_LAMBDA = 18;
/** Cap on catch-up rate when the finger is ahead but still continuous. */
export const SCROLL_LAMBDA_MAX = 72;

export type ScrollTrackState = {
  value: number;
  /** Force the next sample to land on raw (re-entry / shot swap / tab show). */
  snap: boolean;
};

export function createScrollTrack(initial = 0): ScrollTrackState {
  return { value: initial, snap: true };
}

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * Advance smoothed progress toward `raw`.
 * @param dt Seconds since last sample (clamped by caller).
 * @param frameGap When true (long pause / background tab), snap.
 */
export function advanceScrollTrack(
  state: ScrollTrackState,
  raw: number,
  dt: number,
  frameGap = false
): number {
  const target = clamp01(raw);
  if (state.snap || frameGap) {
    state.value = target;
    state.snap = false;
    return state.value;
  }

  const gap = Math.abs(target - state.value);
  if (gap <= SCROLL_SETTLE) {
    state.value = target;
    return state.value;
  }

  // λ grows with gap so flings catch up without a hard pop mid-scrub.
  const lambda = Math.min(
    SCROLL_LAMBDA_MAX,
    SCROLL_LAMBDA + gap * 420
  );
  const step = Math.min(dt, 0.05);
  state.value +=
    (target - state.value) * (1 - Math.exp(-lambda * step));
  if (Math.abs(target - state.value) < SCROLL_SETTLE) {
    state.value = target;
  }
  return state.value;
}

export function requestScrollSnap(state: ScrollTrackState) {
  state.snap = true;
}
