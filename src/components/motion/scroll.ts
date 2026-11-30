/**
 * Lightweight passive scroll store for the header hide/reveal behaviour.
 * Uses a single passive `scroll` listener throttled to one update per animation frame.
 */
export type ScrollSnapshot = {
  /** Current scroll position in px. */
  y: number;
  /** Last non-zero direction: 1 = down, -1 = up, 0 = not scrolled yet. */
  direction: 1 | -1 | 0;
};

type Listener = (state: Readonly<ScrollSnapshot>) => void;

const listeners = new Set<Listener>();
const state: ScrollSnapshot = { y: 0, direction: 0 };
let frame = 0;
let lastY = 0;

function update() {
  frame = 0;
  const y = window.scrollY;
  const dy = y - lastY;
  state.y = y;
  if (dy !== 0) state.direction = dy > 0 ? 1 : -1;
  lastY = y;
  for (const listener of listeners) listener(state);
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update);
}

/** Subscribe to passive scroll updates (called once immediately). */
export function subscribeScroll(listener: Listener): () => void {
  if (listeners.size === 0) {
    lastY = state.y = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
