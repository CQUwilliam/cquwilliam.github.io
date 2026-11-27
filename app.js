const language = document.querySelector('.link-lang');
const languagePage = language.getAttribute('href');
function syncLanguageLink() {
  language.setAttribute('href', languagePage + window.location.hash);
}
syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);

const dialog = document.querySelector('.demo-dialog');
const demoLink = document.querySelector('[data-open-demo]');
const player = dialog.querySelector('video');
const choices = [...dialog.querySelectorAll('[data-clip]')];
function showClip(choice) {
  for (const button of choices) {
    button.setAttribute('aria-pressed', String(button === choice));
  }
  player.poster = 'assets/' + choice.dataset.poster + '.webp';
  player.src = 'assets/' + choice.dataset.clip + '.mp4';
  player.setAttribute('aria-label', choice.textContent.trim());
  player.play().catch(() => {
    // Native playback controls remain available if autoplay is restricted.
  });
}
demoLink.addEventListener('click', (event) => {
  if (typeof dialog.showModal !== 'function' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  dialog.showModal();
  showClip(choices[0]);
});
for (const choice of choices) {
  choice.addEventListener('click', () => showClip(choice));
}
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
  demoLink.focus();
});
