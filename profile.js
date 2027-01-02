// Keep the current section when switching languages, including when opened from disk.
(() => {
  const language = document.querySelector('a.language');
  const original = language.getAttribute('href');
  const target = location.protocol === 'file:' ? original : original.replace(/index\.html$/, '');
  function syncLanguage() {
    const hash = location.hash;
    const keep = ['#open-source', '#research', '#research-interest', '#publications', '#top'].includes(hash);
    language.setAttribute('href', target + (keep ? hash : ''));
  }
  window.addEventListener('hashchange', syncLanguage);
  syncLanguage();
})();

// The research figures still open at full size and link back to the authors.
function setupViewer() {
  const viewer = document.getElementById('viewer');
  if (!viewer?.showModal) return;
  const canvas = viewer.querySelector('.canvas');
  const caption = viewer.querySelector('.caption span');
  const source = viewer.querySelector('.caption a');
  const title = viewer.querySelector('strong');
  const label = document.createTextNode('');
  source.prepend(label);
  for (const link of document.querySelectorAll('.preview')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = new Image();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      title.textContent = link.dataset.title;
      caption.textContent = image.alt;
      source.href = link.dataset.source;
      label.textContent = link.dataset.label;
      canvas.replaceChildren(image);
      canvas.classList.remove('zoomed');
      viewer.showModal();
      canvas.scrollTo(0, 0);
    });
  }
  canvas.addEventListener('click', event => {
    if (event.target.tagName !== 'IMG') return;
    const image = event.target;
    const ratioX = event.offsetX / image.width;
    const ratioY = event.offsetY / image.height;
    canvas.classList.toggle('zoomed');
    canvas.scrollTo(image.width * ratioX - canvas.clientWidth / 2,
                    image.height * ratioY - canvas.clientHeight / 2);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

setupViewer();
