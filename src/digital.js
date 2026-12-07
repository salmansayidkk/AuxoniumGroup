// Manual concept selection: no autoplay, timers or motion dependency.
export function initDigital() {
  const view = document.getElementById('concept-view');
  if (!view) return;
  document.querySelectorAll('[data-concept-button]').forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.conceptButton;
      view.dataset.concept = selected;
      view.querySelectorAll('[data-screen]').forEach((screen) => { screen.hidden = screen.dataset.screen !== selected; });
      document.querySelectorAll('[data-concept-button]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    });
  });
}
