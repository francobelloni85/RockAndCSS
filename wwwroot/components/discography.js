import { esc, img, decade } from '../utils.js';

export function renderDiscography(albums, bandData, basePath) {
  const decades = [...new Set(albums.map(a => decade(a.year)))].sort();

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Discografia</h1>
        <p class="page-subtitle">${albums.length} album di ${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">
      <!-- Decade filter -->
      <div class="filter-bar" role="group" aria-label="Filtra per decade">
        <button class="filter-btn active"
          data-filter-group="decade" data-filter-value="all" data-filter-target=".album-card">
          Tutti
        </button>
        ${decades.map(d => `
          <button class="filter-btn"
            data-filter-group="decade" data-filter-value="${esc(d)}" data-filter-target=".album-card">
            ${esc(d)}
          </button>`).join('')}
      </div>

      <!-- Album grid -->
      <div class="album-grid">
        ${albums.map(album => `
          <article class="album-card" data-filter-decade="${esc(decade(album.year))}">
            <a href="#/album/${album.slug}" class="album-card-link">
              <div class="album-cover-wrap">
                ${img(`${basePath}/${album.cover}`, album.title, 'album-cover')}
                <div class="album-overlay">
                  <span class="album-overlay-btn">Tracklist &amp; Testi</span>
                </div>
              </div>
              <div class="album-info">
                <span class="album-year">${album.year}</span>
                <h2 class="album-title">${esc(album.title)}</h2>
                ${album.label ? `<p class="album-label">${esc(album.label)}</p>` : ''}
              </div>
            </a>
          </article>`).join('')}
      </div>
    </div>
  `;
}
