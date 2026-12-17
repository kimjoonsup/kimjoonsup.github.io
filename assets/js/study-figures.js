(() => {
  const viewer = document.querySelector('#figure-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const frame = viewer.querySelector('div');
  for (const image of document.querySelectorAll('.reading article figure img')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'zoomable';
    button.setAttribute('aria-label', 'Enlarge figure — ' + image.alt);
    image.replaceWith(button);
    button.append(image);
    button.addEventListener('click', () => {
      const copy = image.cloneNode();
      copy.removeAttribute('class');
      copy.removeAttribute('width');
      copy.removeAttribute('height');
      frame.replaceChildren(copy);
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => frame.replaceChildren());
})();
