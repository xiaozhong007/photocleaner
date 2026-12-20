const DRAG_THRESHOLD = 38;
const MAX_TRAVEL = 110;

const demo = document.querySelector('[data-demo]');
if (demo) {
  const visual = demo.querySelector('[data-visual]');
  const card = demo.querySelector('[data-card]');
  const status = demo.querySelector('[data-status]');
  const controls = demo.querySelector('[data-controls]');
  let activePointer;

  function showChoice(choice) {
    demo.dataset.choice = choice;
    status.textContent = choice === 'left' ? demo.dataset.leftMessage : demo.dataset.rightMessage;
  }

  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-choice]')?.dataset.choice;
    if (choice) showChoice(choice);
  });

  card.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    activePointer = { id: event.pointerId, start: event.clientX };
    card.setPointerCapture(event.pointerId);
    visual.classList.add('dragging');
  });

  card.addEventListener('pointermove', (event) => {
    if (activePointer?.id !== event.pointerId) return;
    const distance = event.clientX - activePointer.start;
    const travel = Math.max(-MAX_TRAVEL, Math.min(MAX_TRAVEL, distance));
    visual.style.setProperty('--drag', travel + 'px');
    visual.style.setProperty('--tilt', travel / 9 + 'deg');
  });

  function finishDrag(event, commit) {
    if (activePointer?.id !== event.pointerId) return;
    const distance = event.clientX - activePointer.start;
    activePointer = undefined;
    visual.classList.remove('dragging');
    visual.style.removeProperty('--drag');
    visual.style.removeProperty('--tilt');
    if (commit && Math.abs(distance) >= DRAG_THRESHOLD) showChoice(distance < 0 ? 'left' : 'right');
  }

  card.addEventListener('pointerup', (event) => finishDrag(event, true));
  card.addEventListener('pointercancel', (event) => finishDrag(event, false));
  card.addEventListener('lostpointercapture', (event) => finishDrag(event, false));
}

const FEATURE_LINKS = {
  '#similar-photos': 'feature-similar',
  '#split-title': 'feature-similar',
  '#large-videos': 'feature-videos',
  '#largest-title': 'feature-videos',
  '#clutter': 'feature-clutter',
};

function showLinkedFeature() {
  const fragment = window.location.hash;
  const featureId = FEATURE_LINKS[fragment];
  if (featureId) {
    document.getElementById(featureId).checked = true;
    document.getElementById(fragment.slice(1)).scrollIntoView();
  }
}

window.addEventListener('hashchange', showLinkedFeature);
showLinkedFeature();
