// Progressive enhancement only: the page is complete without this file.

// Current year in the footer.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// "Download as PDF" uses the print stylesheet.
document.querySelectorAll('[data-print]').forEach((el) => {
  el.addEventListener('click', () => window.print());
});

// Mark the nav link for the section currently in view.
const links = new Map(
  [...document.querySelectorAll('.nav a')].map((a) => [a.getAttribute('href').slice(1), a])
);
if ('IntersectionObserver' in window && links.size) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(e.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) io.observe(section);
  });
}
