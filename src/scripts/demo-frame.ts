// Used inside the animated examples under /console/. The page around the frame has the pause button (DemoToggle.astro)
// and sends { demo: 'pause' | 'play' | 'replay' }. While paused, every step waits and CSS animations hold still.
let paused = false;
let resume = () => {};
let replay = () => {};

export const sleep = async (ms: number) => {
  await new Promise((r) => setTimeout(r, ms));
  while (paused) await new Promise<void>((r) => (resume = r));
};

// For examples that stop by themselves: tell the page, so its button can offer to play it again.
export function ended(again: () => void) {
  replay = again;
  parent.postMessage({ demo: 'ended' }, location.origin);
}

addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data?.demo) return;
  if (e.data.demo === 'replay') return replay();
  paused = e.data.demo === 'pause';
  document.documentElement.classList.toggle('paused', paused);
  if (!paused) resume();
});
