import { esc, formatDate } from '../utils.js';

export function renderSearch(songs, posts, concerts, bandData) {
  const results = [
    ...songs.map(s    => ({ type: 'Testo',    title: s.title,    href: `#/lyrics/${s.slug}`,    meta: s.albumSlug || '' })),
    ...posts.map(p    => ({ type: 'Blog',     title: p.title,    href: `#/blog/${p.slug}`,      meta: formatDate(p.date) })),
    ...concerts.map(c => ({ type: 'Concerto', title: c.venue,    href: '#/concerts',             meta: `${c.city}, ${formatDate(c.date)}` })),
  ];

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Ricerca</h1>
        <p class="page-subtitle">Cerca su tutto il sito — <span id="search-count">${results.length} risultati</span></p>
      </div>
    </div>

    <div class="container section">
      <div class="search-bar-wrap">
        <input id="global-search" type="search" class="search-input search-input-lg"
          placeholder="Cerca testi, concerti, articoli..." autofocus aria-label="Ricerca globale">
      </div>

      <div class="search-results">
        ${results.map(r => `
          <a href="${r.href}" class="search-result">
            <span class="search-result-type badge">${esc(r.type)}</span>
            <span class="search-result-title">${esc(r.title)}</span>
            <span class="search-result-meta">${esc(r.meta)}</span>
          </a>`).join('')}
      </div>
    </div>
  `;
}
