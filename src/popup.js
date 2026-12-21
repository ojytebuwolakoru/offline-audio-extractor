'use strict';
const panelToggle = document.querySelector('#details-button');
panelToggle.addEventListener('click', () => {
  const panel = document.querySelector('#local-details');
  panel.hidden = !panel.hidden;
  panelToggle.setAttribute('aria-expanded', String(!panel.hidden));
  panelToggle.lastElementChild.textContent = panel.hidden ? '+' : '−';
});
document.querySelector('#clip').addEventListener('change', event => {
  document.querySelector('[data-demo-status]').textContent = event.target.checked ? 'Example range enabled.' : 'Whole-track example selected.';
});
document.querySelector('[data-demo-primary]').addEventListener('click', () => {
  const format = document.querySelector('#local-format').value;
  const range = document.querySelector('#clip').checked ? '3–21 seconds' : 'whole track';
  document.querySelector('[data-demo-status]').textContent = `Local settings preview: ${format}, ${range}. No extraction is performed.`;
});
