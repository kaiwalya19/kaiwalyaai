const data = window.SITE_CONTENT || {};
const $ = (selector, root = document) => root.querySelector(selector);
const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function renderBlogs(filter = 'All') {
  const grid = $('#blog-grid');
  if (!grid) return;
  const items = (data.blogs || []).filter(item => filter === 'All' || item.category === filter);
  grid.innerHTML = items.map((item, index) => `
    <article class="blog-card glass">
      <div class="card-top"><span class="mini-tag">${safe(item.category)}</span><span class="small-muted">${safe(item.date)}</span></div>
      <div class="blog-index">0${index + 1}</div><h3>${safe(item.title)}</h3><p>${safe(item.excerpt)}</p>
      <div class="card-bottom"><span>${safe(item.tag)} · ${safe(item.read)}</span><a href="${safe(item.url)}" aria-label="Read ${safe(item.title)}">↗</a></div>
    </article>`).join('');
}

const projectGrid = $('#project-grid');
if (projectGrid) {
  projectGrid.innerHTML = (data.projects || []).map(item => `
    <article class="project-card">
      <div class="project-visual-frame">
        <div class="project-visual-meta"><span>TECHNICAL SNAPSHOT</span><span>NO. ${safe(item.number)}</span></div>
        <img class="project-visual" src="${safe(item.visual || 'assets/visuals/hero-system.svg')}" alt="${safe(item.visualAlt || item.title)}" loading="lazy" decoding="async">
        <span class="visual-cross visual-cross-one" aria-hidden="true">+</span>
        <span class="visual-cross visual-cross-two" aria-hidden="true">✳</span>
      </div>
      <div class="project-content">
        <div class="project-top"><span>${safe(item.number)} / ${safe(item.type)}</span><span class="project-arrow">↗</span></div>
        <h3>${safe(item.title)}</h3>
        <p>${safe(item.description)}</p>
        <div class="chips">${(item.stack || []).map(tag => `<span>${safe(tag)}</span>`).join('')}</div>
      </div>
    </article>`).join('');
}

const appGrid = $('#app-grid');
if (appGrid) {
  appGrid.innerHTML = (data.apps || []).map(item => `
    <article class="app-card glass">
      <div class="app-card-top"><span class="app-icon">${safe(item.icon)}</span><span class="status">${safe(item.status)}</span></div>
      <div class="mini-tag">${safe(item.type)}</div><h3>${safe(item.title)}</h3><p>${safe(item.description)}</p>
    </article>`).join('');
}

// Only populate a data-driven materials list when entries are supplied.
// This leaves the hand-authored career, award and education sections untouched.
const materialList = $('#material-list');
if (materialList && (data.materials || []).length) {
  materialList.innerHTML = data.materials.map(item => `
    <a class="material-item" href="${safe(item.url)}">
      <span class="material-icon">${safe(item.icon)}</span>
      <span class="material-copy"><small>${safe(item.type)}</small><strong>${safe(item.title)}</strong><em>${safe(item.detail)}</em></span>
      <span class="material-arrow">↗</span>
    </a>`).join('');
}

renderBlogs();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  renderBlogs(button.dataset.filter);
}));

const profile = data.profile || {};
const emailLink = $('#email-link');
const linkedinLink = $('#linkedin-link');
const githubLink = $('#github-link');
if (emailLink && profile.email) {
  emailLink.href = `mailto:${profile.email}`;
  emailLink.innerHTML = `${safe(profile.email)} <span>↗</span>`;
}
if (linkedinLink && profile.linkedin) linkedinLink.href = profile.linkedin;
if (githubLink && profile.github) githubLink.href = profile.github;

const year = $('#year');
if (year) year.textContent = new Date().getFullYear();

const menu = $('#menu');
const nav = $('#nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
}

window.addEventListener('scroll', () => {
  const progress = $('#progress');
  if (!progress) return;
  const maxScroll = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (maxScroll > 0 ? scrollY / maxScroll * 100 : 0) + '%';
}, { passive: true });

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.section, .quote-band').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}

// Subtle pointer-driven depth on desktop; touch and reduced-motion users get a static scene.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const heroArt = $('.hero-art');
if (heroArt && finePointer && !reduceMotion) {
  heroArt.addEventListener('pointermove', event => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroArt.style.setProperty('--pointer-x', (x * 7).toFixed(2) + 'deg');
    heroArt.style.setProperty('--pointer-y', (y * -7).toFixed(2) + 'deg');
  });
  heroArt.addEventListener('pointerleave', () => {
    heroArt.style.setProperty('--pointer-x', '0deg');
    heroArt.style.setProperty('--pointer-y', '0deg');
  });
}

if (projectGrid && finePointer && !reduceMotion) {
  projectGrid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-y', (x * 4.5).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-x', (y * -4.5).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}
