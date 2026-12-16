// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Tabs: each section is shown on its own, selected by the URL hash
const panels = [...document.querySelectorAll('.tab-panel')];
const navLinks = [...nav.querySelectorAll('a')];
function showTab() {
  let tab = location.hash.slice(1) || 'home';
  if (!panels.some(p => p.dataset.tab === tab)) tab = 'home';
  panels.forEach(p => p.classList.toggle('active', p.dataset.tab === tab));
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + tab));
  document.title = (tab === 'home' ? '' : navLinks.find(a => a.getAttribute('href') === '#' + tab).textContent + ' | ')
    + 'SWECHA – Society for Women Empowerment';
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showTab);
showTab();

// Keep portrait slots intentional until the team photos are added.
document.querySelectorAll('.leader-photo img').forEach(image => {
  const showPlaceholder = () => {
    if (image.naturalWidth) return;
    image.hidden = true;
    image.parentElement.classList.add('is-placeholder');
  };
  image.addEventListener('error', showPlaceholder);
  if (image.complete) showPlaceholder();
});

// Activity filters
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    document.querySelectorAll('.gallery figure').forEach(fig => {
      fig.classList.toggle('hide', f !== 'all' && fig.dataset.cat !== f);
    });
  });
});

// Class photo slideshow
document.querySelectorAll('.gallery-slideshow').forEach(slideshow => {
  const slides = [...slideshow.querySelectorAll('.slideshow-image')];
  const dots = [...slideshow.querySelectorAll('.slideshow-dot')];
  let currentSlide = 0;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === currentSlide;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
      dots[i].classList.toggle('active', active);
      dots[i].setAttribute('aria-pressed', String(active));
    });
  }

  slideshow.querySelector('.slide-control.previous').addEventListener('click', () => showSlide(currentSlide - 1));
  slideshow.querySelector('.slide-control.next').addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
});

// Animated counters
function animateCount(el) {
  const target = +el.dataset.count;
  const plus = el.hasAttribute('data-plus') ? '+' : '';
  const start = performance.now();
  const dur = 1600;
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + (p === 1 ? plus : '');
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

// Scroll reveal + triggers
document.querySelectorAll('.section-title, .area, .vm-card, .gallery figure, .person, .info-card, .exp-card').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    if (el.dataset.count) animateCount(el);
    else if (el.classList.contains('bars')) el.classList.add('show');
    else el.classList.add('in');
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal, [data-count], .bars').forEach(el => io.observe(el));

// Contact form -> mailto
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `Name: ${d.get('name')}\nContact: ${d.get('contact')}\n\n${d.get('message')}`;
  window.location.href = `mailto:swechango252@gmail.com?subject=${encodeURIComponent('Enquiry from website')}&body=${encodeURIComponent(body)}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
