const formatAMPM = (date) => {
  let hours = date.getHours();
  let minutes = date.getMinutes();

  hours %= 12;
  hours = hours || 12;
  minutes = minutes < 10 ? `0${minutes}` : minutes;

  return `${hours}:${minutes}`;
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Clock in the top bar
const span = document.getElementById('span');

if (span) {
  const time = () => {
    span.textContent = formatAMPM(new Date());
  };

  time();
  setInterval(time, 1000);
}

// Reading progress on blog posts
const post = document.querySelector('.blog-post');

if (post) {
  const bar = document.createElement('div');
  bar.className = 'read-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    bar.style.setProperty('--progress', progress);
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

// Fade sections in as they enter the viewport
const reveals = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

// Card rows: previous / next buttons that page by whole cards. They only
// show when the row overflows, and each disables at its end of the row.
document.querySelectorAll('[data-shelf]').forEach((shelf) => {
  const track = shelf.querySelector('.track');
  const nav = shelf.querySelector('.shelf-nav');

  if (!track || !nav) return;

  const prev = nav.querySelector('[data-dir="-1"]');
  const next = nav.querySelector('[data-dir="1"]');

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;

    nav.hidden = max <= 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  };

  const page = (dir) => {
    const card = track.querySelector('li');

    if (!card) return;

    const style = getComputedStyle(track);
    const gap = parseFloat(style.columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const view = track.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const count = Math.max(1, Math.floor((view + gap) / step));

    track.scrollBy({
      left: dir * step * count,
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
    });
  };

  prev.addEventListener('click', () => page(-1));
  next.addEventListener('click', () => page(1));

  let frame = 0;

  track.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    },
    { passive: true },
  );

  if ('ResizeObserver' in window) {
    new ResizeObserver(update).observe(track);
  } else {
    window.addEventListener('resize', update);
  }

  update();
});
