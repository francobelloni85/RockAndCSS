import { esc } from '../utils.js';

export function renderNav(bandData) {
  const links = [
    { href: '/',            label: 'Home' },
    { href: '/discography', label: 'Discografia' },
    { href: '/lyrics',      label: 'Testi' },
    { href: '/concerts',    label: 'Live Storici' },
    { href: '/blog',        label: 'Blog' },
    { href: '/biography',   label: 'Biografia' },
    { href: '/video',       label: 'Video' },
    { href: '/gallery',     label: 'Gallery' },
  ];

  return `
    <div class="nav-inner">
      <a href="#/" class="nav-brand">
        <span class="nav-band">${esc(bandData.name)}</span>
        <span class="nav-tag">Fan Site</span>
      </a>

      <button class="nav-toggle" id="nav-toggle" aria-label="Apri menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <ul class="nav-menu" id="nav-menu" role="list">
        ${links.map(l => `
          <li role="listitem">
            <a href="#${l.href}" class="nav-link" data-route="${l.href}">${l.label}</a>
          </li>`).join('')}
        <li role="listitem">
          <a href="#/search" class="nav-link nav-search-icon" aria-label="Ricerca">🔍</a>
        </li>

      </ul>
    </div>
  `;
}

export function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu   = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Close menu on any link click (mobile)
  menu.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}
