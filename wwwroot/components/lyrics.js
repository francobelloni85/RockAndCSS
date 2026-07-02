import { esc, formatLyrics } from '../utils.js';

export function renderLyricsList(songs, albums, bandData) {
  // Group songs by album
  const albumMap = Object.fromEntries(albums.map(a => [a.slug, a]));
  const grouped  = {};
  songs.forEach(s => {
    const key = s.albumSlug || 'other';
    (grouped[key] ??= []).push(s);
  });

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Testi</h1>
        <p class="page-subtitle">${songs.length} canzoni di ${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">
      <!-- Live search -->
      <div class="search-bar-wrap">
        <input id="lyrics-search" type="search" class="search-input"
          placeholder="Cerca per titolo o album..." aria-label="Cerca testi">
      </div>

      <!-- Song list -->
      <div class="lyrics-list">
        ${albums.map(album => {
          const albumSongs = grouped[album.slug] || [];
          if (!albumSongs.length) return '';
          return `
            <div class="lyrics-album-group">
              <h2 class="lyrics-album-heading">${esc(album.title)} <span class="lyrics-album-year">(${album.year})</span></h2>
              ${albumSongs.map(s => `
                <a href="#/lyrics/${s.slug}" class="lyrics-item"
                  data-title="${esc(s.title)}" data-album="${esc(album.title)}">
                  <span class="lyrics-item-title">${esc(s.title)}</span>
                  <span class="lyrics-item-duration">${esc(s.duration || '')}</span>
                  <span class="lyrics-item-arrow">→</span>
                </a>`).join('')}
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

export function renderLyrics(song, bandData) {
  return `
    <div class="page-header">
      <div class="container">
        <a href="#/lyrics" class="back-link">← Testi</a>
        <h1 class="page-title">${esc(song.title)}</h1>
        <p class="page-subtitle">${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">
      <div class="lyrics-detail">

        <!-- Song meta -->
        <aside class="lyrics-meta-card">
          ${song.albumSlug ? `<a href="#/album/${song.albumSlug}" class="back-link" style="display:inline-block;margin-bottom:16px">← Album</a>` : ''}
          <div class="meta-row"><span>Anno</span><strong>${song.year || '—'}</strong></div>
          ${song.duration ? `<div class="meta-row"><span>Durata</span><strong>${esc(song.duration)}</strong></div>` : ''}
          ${song.writers?.length ? `<div class="meta-row"><span>Autori</span><strong>${song.writers.map(esc).join(', ')}</strong></div>` : ''}

          <!-- YouTube embed -->
          ${song.youtubeId ? `
            <div class="yt-embed" style="margin-top:24px">
              <iframe src="https://www.youtube.com/embed/${esc(song.youtubeId)}"
                title="${esc(song.title)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen loading="lazy"></iframe>
            </div>` : ''}

          <button class="share-btn btn btn-ghost" style="width:100%;margin-top:16px">↗ Condividi</button>
        </aside>

        <!-- Lyrics text -->
        <div class="lyrics-text">
          ${formatLyrics(song.lyrics)}
        </div>

      </div>
    </div>
  `;
}
