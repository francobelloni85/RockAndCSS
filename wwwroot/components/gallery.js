import { esc } from '../utils.js';

export function renderGallery(gallery, bandData, basePath) {
  const years = [...new Set(gallery.map(p => p.year).filter(Boolean))].sort((a,b) => b-a);

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Gallery</h1>
        <p class="page-subtitle">${gallery.length} foto di ${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">
      <!-- Year filter -->
      <div class="filter-bar">
        <button class="filter-btn active"
          data-filter-group="galleryyear" data-filter-value="all" data-filter-target=".gallery-item">
          Tutte
        </button>
        ${years.map(y => `
          <button class="filter-btn"
            data-filter-group="galleryyear" data-filter-value="${y}" data-filter-target=".gallery-item">
            ${y}
          </button>`).join('')}
      </div>

      <div class="gallery-grid">
        ${gallery.map(photo => `
          <div class="gallery-item" data-filter-galleryyear="${photo.year || ''}">
            <a href="${basePath}/${photo.src}" class="glightbox" data-gallery="band-gallery"
              data-title="${esc(photo.caption || '')}" data-description="${photo.year || ''}">
              <img src="${basePath}/${photo.src}" alt="${esc(photo.caption || '')}" loading="lazy"
                onerror="this.onerror=null;this.src='assets/placeholder.jpg'">
              <div class="gallery-item-overlay">
                <span>🔍</span>
                <p>${esc(photo.caption || '')}</p>
              </div>
            </a>
          </div>`).join('')}
      </div>
    </div>
  `;
}
