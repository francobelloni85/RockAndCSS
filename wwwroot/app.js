// ============================================================
// app.js — Main application: router, init, nav, footer
// ============================================================

import { fetchJSON, getCurrentRoute, sleep, esc } from './utils.js';
import { renderNav, initNav } from './components/nav.js';
import { renderHome }         from './components/home.js';
import { renderDiscography }  from './components/discography.js';
import { renderAlbum }        from './components/album.js';
import { renderLyricsList, renderLyrics } from './components/lyrics.js';
import { renderConcerts }     from './components/concerts.js';
import { renderBlogList, renderBlogPost } from './components/blog.js';
import { renderBiography }    from './components/biography.js';
import { renderVideo }        from './components/video.js';
import { renderGallery }      from './components/gallery.js';
import { renderSearch }       from './components/search.js';
import { renderNotFound }     from './components/notfound.js';

// ── App state ─────────────────────────────────────────────
const state = {
  bandId:   null,
  bandData: null,
  basePath: null,
};

// ── Bootstrap ─────────────────────────────────────────────
async function init() {
  state.basePath = 'data';

  try {
    state.bandData = await fetchJSON(`${state.basePath}/band.json`);
  } catch {
    document.getElementById('app').innerHTML = renderError(
      'Band non trovata',
      `Impossibile caricare i dati per la band "<strong>${esc(state.bandId)}</strong>".`,
    );
    return;
  }

  const { bandData, basePath } = state;
  state.bandId = bandData.id || 'band';

  // Apply band theme CSS
  document.getElementById('theme-css').href = `${basePath}/theme.css`;
  document.body.dataset.band = state.bandId;

  // Google Fonts are loaded by theme.css — nothing to do here

  // Nav, Footer & Banner (rendered once)
  document.getElementById('site-nav').innerHTML    = renderNav(bandData);
  document.getElementById('site-footer').innerHTML = renderFooter(bandData);
  document.getElementById('site-banner').innerHTML = renderBanner(bandData);
  initNav();

  // Router
  window.addEventListener('hashchange', route);
  route();
}

// ── Router ────────────────────────────────────────────────
async function route() {
  const hash    = getCurrentRoute();
  const app     = document.getElementById('app');
  const { bandData, basePath } = state;

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Page-exit fade
  app.classList.add('page-exit');
  await sleep(180);
  app.classList.remove('page-exit');

  // Show loading skeleton during fetch
  app.innerHTML = `<div class="page-loading"><div class="spinner"></div></div>`;

  // Update active nav link
  updateActiveNav(hash);

  try {
    if (hash === '/' || hash === '') {
      setMeta(bandData.name, bandData.tagline);
      const [albums, concerts, posts] = await Promise.all([
        fetchJSON(`${basePath}/albums.json`).catch(() => []),
        fetchJSON(`${basePath}/concerts.json`).catch(() => []),
        fetchJSON(`${basePath}/blog.json`).catch(() => []),
      ]);
      app.innerHTML = renderHome(bandData, basePath, albums, concerts, posts);

    } else if (hash === '/discography') {
      setMeta(`Discografia — ${bandData.name}`, `Tutti gli album di ${bandData.name}`);
      const albums = await fetchJSON(`${basePath}/albums.json`);
      app.innerHTML = renderDiscography(albums, bandData, basePath);

    } else if (hash.startsWith('/album/')) {
      const slug   = hash.slice('/album/'.length);
      const albums = await fetchJSON(`${basePath}/albums.json`);
      const songs  = await fetchJSON(`${basePath}/songs.json`);
      const album  = albums.find(a => a.slug === slug);
      if (!album) { app.innerHTML = renderNotFound(); return; }
      setMeta(`${album.title} — ${bandData.name}`, album.description || album.title);
      app.innerHTML = renderAlbum(album, songs, bandData, basePath);

    } else if (hash === '/lyrics') {
      setMeta(`Testi — ${bandData.name}`, `Testi delle canzoni di ${bandData.name}`);
      const [songs, albums] = await Promise.all([
        fetchJSON(`${basePath}/songs.json`),
        fetchJSON(`${basePath}/albums.json`),
      ]);
      app.innerHTML = renderLyricsList(songs, albums, bandData);

    } else if (hash.startsWith('/lyrics/')) {
      const slug  = hash.slice('/lyrics/'.length);
      const songs = await fetchJSON(`${basePath}/songs.json`);
      const song  = songs.find(s => s.slug === slug);
      if (!song) { app.innerHTML = renderNotFound(); return; }
      setMeta(`${song.title} — Testo`, `Testo di ${song.title} di ${bandData.name}`);
      app.innerHTML = renderLyrics(song, bandData);

    } else if (hash === '/concerts') {
      setMeta(`Concerti — ${bandData.name}`, `Tutti i concerti di ${bandData.name}`);
      const concerts = await fetchJSON(`${basePath}/concerts.json`);
      app.innerHTML = renderConcerts(concerts, bandData);

    } else if (hash === '/blog') {
      setMeta(`Blog — ${bandData.name}`, `Articoli fan su ${bandData.name}`);
      const posts = await fetchJSON(`${basePath}/blog.json`);
      app.innerHTML = renderBlogList(posts, bandData, basePath);

    } else if (hash.startsWith('/blog/')) {
      const slug  = hash.slice('/blog/'.length);
      const posts = await fetchJSON(`${basePath}/blog.json`);
      const post  = posts.find(p => p.slug === slug);
      if (!post) { app.innerHTML = renderNotFound(); return; }
      setMeta(`${post.title} — Blog`, post.summary || post.title);
      app.innerHTML = renderBlogPost(post, bandData, basePath);

    } else if (hash === '/biography') {
      setMeta(`Biografia — ${bandData.name}`, `La storia di ${bandData.name}`);
      const bio = await fetchJSON(`${basePath}/biography.json`);
      app.innerHTML = renderBiography(bio, bandData);

    } else if (hash === '/video') {
      setMeta(`Video — ${bandData.name}`, `Video ufficiali e live di ${bandData.name}`);
      const videos = await fetchJSON(`${basePath}/videos.json`);
      app.innerHTML = renderVideo(videos, bandData);

    } else if (hash === '/gallery') {
      setMeta(`Gallery — ${bandData.name}`, `Foto di ${bandData.name}`);
      const gallery = await fetchJSON(`${basePath}/gallery.json`);
      app.innerHTML = renderGallery(gallery, bandData, basePath);
      // Init GLightbox after DOM render
      if (window.GLightbox) GLightbox({ selector: '.glightbox' });

    } else if (hash === '/search') {
      setMeta(`Ricerca — ${bandData.name}`, `Cerca su ${bandData.name} Fan Site`);
      const [songs, posts, concerts] = await Promise.all([
        fetchJSON(`${basePath}/songs.json`).catch(() => []),
        fetchJSON(`${basePath}/blog.json`).catch(() => []),
        fetchJSON(`${basePath}/concerts.json`).catch(() => []),
      ]);
      app.innerHTML = renderSearch(songs, posts, concerts, bandData);

    } else {
      app.innerHTML = renderNotFound();
    }
  } catch (err) {
    console.error('Route error:', err);
    app.innerHTML = renderError('Errore di caricamento', err.message);
  }

  // Page-enter fade
  app.classList.add('page-enter');
  setTimeout(() => app.classList.remove('page-enter'), 400);

  // Init interactive widgets rendered by components
  initWidgets();
}

// ── Nav helpers ───────────────────────────────────────────
function updateActiveNav(hash) {
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.remove('active');
    const href = a.getAttribute('href')?.replace('#', '') || '';
    if (
      href === hash ||
      (hash === '/' && href === '/') ||
      (hash.startsWith('/album/') && href === '/discography') ||
      (hash.startsWith('/lyrics/') && href === '/lyrics') ||
      (hash.startsWith('/blog/')   && href === '/blog')
    ) {
      a.classList.add('active');
    }
  });
}

// ── Meta helpers ──────────────────────────────────────────
function setMeta(title, description) {
  document.title = title;
  let meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = description || title;
}

// ── Affiliate Banner ──────────────────────────────────────
function renderBanner(bandData) {
  if (!bandData.affiliateLink) return '';
  return `
    <div class="banner-inner">
      <div class="banner-content">
        <span class="banner-icon">🛒</span>
        <div class="banner-text">
          <strong>Supporta il sito dei fan!</strong>
          <span>Acquista la musica dei ${esc(bandData.name)} e molto altro su Amazon.</span>
        </div>
      </div>
      <a href="${esc(bandData.affiliateLink)}" target="_blank" rel="noopener" class="btn banner-btn">
        Vai su Amazon →
      </a>
    </div>
  `;
}

// ── Footer ────────────────────────────────────────────────
function renderFooter(bandData) {
  const socials = bandData.social || {};
  const icons = { facebook:'f', instagram:'ig', twitter:'tw', youtube:'yt', spotify:'sp' };

  const links = Object.entries(socials)
    .filter(([, u]) => u)
    .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" class="footer-social">${icons[k] || k}</a>`)
    .join('');

  return `
    <div class="footer-inner">
      <div class="footer-brand">
        <strong>${esc(bandData.name)}</strong>
        <span>Fan Site</span>
      </div>
      <nav class="footer-nav">
        <a href="#/discography">Discografia</a>
        <a href="#/testi">Testi</a>
        <a href="#/concerts">Concerti</a>
        <a href="#/blog">Blog</a>
        <a href="#/biography">Biografia</a>
        <a href="#/video">Video</a>
        <a href="#/gallery">Gallery</a>
      </nav>
      ${links ? `<div class="footer-socials">${links}</div>` : ''}
      <p class="footer-disclaimer">${esc(bandData.disclaimer || 'Sito fan non ufficiale. Tutti i diritti appartengono ai rispettivi proprietari.')}</p>
      <p class="footer-copy">© ${new Date().getFullYear()} — Realizzato con RockAndCSS | <a href="https://github.com/francobelloni85/RockAndCSS" target="_blank" rel="noopener" style="color: inherit;">Repository GitHub</a></p>
    </div>
  `;
}

// ── Error states ──────────────────────────────────────────
function renderError(title, message) {
  return `
    <div class="error-state">
      <div class="error-icon">⚠</div>
      <h2>${esc(title)}</h2>
      <p>${message}</p>
      <button onclick="location.reload()" class="btn btn-primary">Riprova</button>
    </div>
  `;
}

// ── Interactive widgets init ──────────────────────────────
// Called after every route render to wire up tabs, accordions, filters, etc.
function initWidgets() {
  // ---- Tabs ----
  document.querySelectorAll('[data-tab-trigger]').forEach(btn => {
    btn.addEventListener('click', () => {
      const group  = btn.dataset.tabGroup;
      const target = btn.dataset.tabTrigger;
      document.querySelectorAll(`[data-tab-group="${group}"][data-tab-trigger]`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`[data-tab-group="${group}"][data-tab-panel]`).forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.querySelector(`[data-tab-group="${group}"][data-tab-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  // ---- Accordion ----
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');
      // Close all in same group
      const group = btn.closest('.accordion-group');
      if (group) {
        group.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('open'));
        group.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      }
      if (!isOpen) { btn.classList.add('open'); body?.classList.add('open'); }
    });
  });

  // ---- Category / decade filter buttons ----
  document.querySelectorAll('[data-filter-group]').forEach(btn => {
    btn.addEventListener('click', () => {
      const group  = btn.dataset.filterGroup;
      const value  = btn.dataset.filterValue;
      const target = btn.dataset.filterTarget;
      document.querySelectorAll(`[data-filter-group="${group}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll(target).forEach(el => {
        const matches = value === 'all' || el.dataset[`filter${group.charAt(0).toUpperCase()+group.slice(1)}`] === value;
        el.style.display = matches ? '' : 'none';
      });
    });
  });

  // ---- Live search (lyrics list) ----
  const lyricsSearch = document.getElementById('lyrics-search');
  if (lyricsSearch) {
    lyricsSearch.addEventListener('input', () => {
      const q = lyricsSearch.value.toLowerCase();
      document.querySelectorAll('.lyrics-item').forEach(item => {
        const hay = (item.dataset.title + ' ' + item.dataset.album).toLowerCase();
        item.style.display = hay.includes(q) ? '' : 'none';
      });
    });
  }

  // ---- Global search box ----
  const globalSearch = document.getElementById('global-search');
  if (globalSearch) {
    globalSearch.addEventListener('input', () => {
      const q = globalSearch.value.toLowerCase();
      document.querySelectorAll('.search-result').forEach(item => {
        const hay = item.textContent.toLowerCase();
        item.style.display = hay.includes(q) ? '' : 'none';
      });
      const count = document.querySelectorAll('.search-result:not([style*="none"])').length;
      const counter = document.getElementById('search-count');
      if (counter) counter.textContent = `${count} risultati`;
    });
  }

  // ---- Share button ----
  document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (navigator.share) {
        navigator.share({ title: document.title, url: window.location.href });
      } else {
        navigator.clipboard?.writeText(window.location.href);
        btn.textContent = 'Link copiato!';
        setTimeout(() => btn.textContent = '↗ Condividi', 2000);
      }
    });
  });
}

// ── Start ─────────────────────────────────────────────────
init();
