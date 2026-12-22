const clips = document.querySelectorAll('video');
const motion = document.querySelector('.motion');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduceMotion.matches || Boolean(navigator.connection?.saveData);

function updateClips() {
  motion.toggleAttribute('data-paused', paused);
  const label = paused ? 'Play previews' : 'Pause previews';
  motion.setAttribute('aria-label', label);
  motion.title = label;
  for (const clip of clips) {
    if (paused || document.hidden) {
      clip.pause();
    } else {
      clip.play().catch(() => {}); // The poster remains visible if autoplay is blocked.
    }
  }
}

motion.hidden = false;
motion.addEventListener('click', () => {
  paused = !paused;
  updateClips();
});
reduceMotion.addEventListener('change', event => {
  paused = event.matches;
  updateClips();
});
document.addEventListener('visibilitychange', updateClips);
updateClips();

// Keep the lab portrait as the default. Touch and keyboard users can swap photos, too.
const portrait = document.querySelector('.portrait');
function showRobotPhoto(show) {
  portrait.classList.toggle('show-g1', show);
  portrait.setAttribute('aria-label', show
    ? 'JC Hu with a Unitree G1. Show portrait'
    : 'JC Hu. Show photo with a Unitree G1');
}
portrait.addEventListener('pointerenter', e => {
  if (e.pointerType === 'mouse') showRobotPhoto(true);
});
portrait.addEventListener('pointerleave', e => {
  if (e.pointerType === 'mouse') showRobotPhoto(false);
});
portrait.addEventListener('click', () => showRobotPhoto(!portrait.classList.contains('show-g1')));
