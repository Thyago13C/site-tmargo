// Keep the opening layout at its initial visible height while browser bars move.
(() => {
  const hero = document.querySelector('#inicio > .hero');
  const portrait = matchMedia('(orientation: portrait)');
  let previousWidth;
  function measure() {
    const width = document.documentElement.clientWidth;
    if (previousWidth === width) return;
    previousWidth = width;
    hero.style.setProperty('--opening-height', window.innerHeight + 'px');
  }
  measure();
  window.addEventListener('resize', measure);
  portrait.addEventListener('change', () => {
    previousWidth = undefined;
    measure();
  });
})();
