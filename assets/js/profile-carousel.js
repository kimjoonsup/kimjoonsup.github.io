(() => {
  const figure = document.querySelector('.picture');
  if (!figure) return;
  const image = figure.querySelector('img');
  const caption = figure.querySelector('.caption');
  const photo = figure.querySelector('.photo');
  const picker = figure.querySelector('.picker');
  const choices = Array.from(picker.querySelectorAll('button'));
  let active = choices.findIndex(button => button.getAttribute('aria-pressed') === 'true');

  function show(index) {
    const next = (index + choices.length) % choices.length;
    const { src, alt, caption: label } = choices[next].dataset;
    active = next;
    image.src = src;
    image.alt = alt;
    image.dataset.location = next === 0 ? 'london' : 'tennis';
    caption.textContent = label;
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === next)));
  }
  choices.forEach((button, i) => button.addEventListener('click', () => show(i)));
  figure.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(active + (event.key === 'ArrowRight' ? 1 : -1));
    if (picker.contains(event.target)) choices[active].focus();
  });

  let origin;
  let swiped = false;
  photo.addEventListener('pointerdown', event => {
    origin = {x: event.clientX, y: event.clientY};
    swiped = false;
  });
  photo.addEventListener('pointercancel', () => { origin = null; });
  photo.addEventListener('pointerup', event => {
    if (!origin) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    origin = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      show(active + (dx < 0 ? 1 : -1));
    }
  });
  photo.addEventListener('click', event => {
    if (!swiped || event.detail === 0) show(active + 1);
    swiped = false;
  });
  picker.hidden = false;
})();
