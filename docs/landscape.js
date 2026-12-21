const pages = Array.from(document.querySelectorAll('main section'));
const chapters = Array.from(document.querySelectorAll('.chapters a'));
const gallery = document.querySelector('#gallery');
const theme = document.querySelector('meta[name="theme-color"]');
let current = 0;

function updatePage() {
  const mid = window.innerHeight / 2;
  const index = pages.findIndex(section => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= mid && bounds.bottom > mid;
  });
  if (index < 0 || document.body.dataset.view === pages[index].id) return;
  current = index;
  document.body.dataset.view = pages[index].id;
  theme.content = ['#ccefe8', '#ddf4ef', '#073738'][index];
  chapters.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function toggleGallery() {
  const page = pages[current];
  const active = document.body.classList.toggle('viewing');
  gallery.setAttribute('aria-pressed', String(active));
  gallery.querySelector('span').textContent = active ? '返回' : '赏画';
  gallery.querySelector('use').setAttribute('href', active ? '#close' : '#view');
  page.scrollIntoView({block: 'start', behavior: 'instant'});
}

gallery.hidden = false;
gallery.addEventListener('click', toggleGallery);
window.addEventListener('scroll', updatePage, {passive: true});
window.addEventListener('resize', updatePage);
window.addEventListener('pageshow', updatePage);
document.addEventListener('keydown', event => {
  if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
  if (event.key === 'Escape' && document.body.classList.contains('viewing')) {
    toggleGallery();
    gallery.focus({preventScroll: true});
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    const next = current + (event.key === 'ArrowRight' ? 1 : -1);
    if (pages[next]) pages[next].scrollIntoView({block: 'start'});
  }
});
updatePage();
