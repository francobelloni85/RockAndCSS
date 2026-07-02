import { esc } from '../utils.js';

export function renderVideo(videos, bandData) {
  const categories = ['Tutti', ...new Set(videos.map(v => v.category).filter(Boolean))];

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Video</h1>
        <p class="page-subtitle">${videos.length} video di ${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">
      <!-- Category filter -->
      <div class="filter-bar">
        ${categories.map((cat, i) => `
          <button class="filter-btn ${i === 0 ? 'active' : ''}"
            data-filter-group="videocat"
            data-filter-value="${i === 0 ? 'all' : esc(cat)}"
            data-filter-target=".video-card">
            ${esc(cat)}
          </button>`).join('')}
      </div>

      <div class="video-grid">
        ${videos.map(v => `
          <div class="video-card" data-filter-videocat="${esc(v.category || '')}">
            <div class="yt-embed">
              <iframe
                src="https://www.youtube.com/embed/${esc(v.youtubeId)}?rel=0"
                title="${esc(v.title)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen loading="lazy"></iframe>
            </div>
            <div class="video-info">
              <span class="badge">${esc(v.category || '')}</span>
              <h3 class="video-title">${esc(v.title)}</h3>
              ${v.year ? `<p class="video-year">${v.year}</p>` : ''}
              ${v.description ? `<p class="video-desc">${esc(v.description)}</p>` : ''}
            </div>
          </div>`).join('')}
      </div>
    </div>
  `;
}
