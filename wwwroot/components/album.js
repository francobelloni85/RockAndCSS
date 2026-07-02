import { esc, img, formatDate } from '../utils.js';

export function renderAlbum(album, allSongs, bandData, basePath) {
  const songs = allSongs.filter(s => s.albumSlug === album.slug);
  // Build a map for quick lookup by songSlug
  const songMap = Object.fromEntries(allSongs.map(s => [s.slug, s]));

  const tracklist = album.tracklist || [];

  return `
    <div class="page-header">
      <div class="container">
        <a href="#/discography" class="back-link">← Discografia</a>
        <h1 class="page-title">${esc(album.title)}</h1>
        <p class="page-subtitle">${esc(bandData.name)} · ${album.year}</p>
      </div>
    </div>

    <div class="container section">
      <div class="album-detail">

        <!-- Cover + meta -->
        <div class="album-detail-aside">
          ${img(`${basePath}/${album.cover}`, album.title, 'album-detail-cover')}
          <div class="album-detail-meta">
            ${album.year    ? `<div class="meta-row"><span>Anno</span><strong>${album.year}</strong></div>` : ''}
            ${album.label   ? `<div class="meta-row"><span>Label</span><strong>${esc(album.label)}</strong></div>` : ''}
            ${album.genre   ? `<div class="meta-row"><span>Genere</span><strong>${esc(album.genre)}</strong></div>` : ''}
            ${tracklist.length ? `<div class="meta-row"><span>Tracce</span><strong>${tracklist.length}</strong></div>` : ''}
          </div>
        </div>

        <!-- Tracklist -->
        <div class="album-detail-main">
          ${album.description ? `<p class="album-description">${esc(album.description)}</p>` : ''}

          <h2 class="section-subtitle">Tracklist</h2>
          <ol class="tracklist">
            ${tracklist.map(track => {
              const songData = songMap[track.songSlug];
              const hasLyrics = songData && songData.lyrics;
              return `
                <li class="track-item">
                  <span class="track-num">${track.trackNumber}</span>
                  <div class="track-info">
                    ${hasLyrics
                      ? `<a href="#/lyrics/${track.songSlug}" class="track-title">${esc(track.title)}</a>`
                      : `<span class="track-title">${esc(track.title)}</span>`
                    }
                    ${songData?.writers ? `<span class="track-writers">${songData.writers.map(esc).join(', ')}</span>` : ''}
                  </div>
                  <span class="track-duration">${esc(track.duration || '')}</span>
                  ${hasLyrics ? `<a href="#/lyrics/${track.songSlug}" class="track-lyrics-btn" title="Leggi il testo">T</a>` : ''}
                </li>`;
            }).join('')}
          </ol>

          <!-- YouTube player if album has a featured video -->
          ${album.youtubePlaylist ? `
            <div class="yt-embed-wrap" style="margin-top:40px">
              <h2 class="section-subtitle">Ascolta su YouTube</h2>
              <div class="yt-embed">
                <iframe src="https://www.youtube.com/embed/videoseries?list=${esc(album.youtubePlaylist)}"
                  title="${esc(album.title)} playlist"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen loading="lazy"></iframe>
              </div>
            </div>` : ''}
        </div>

      </div>
    </div>
  `;
}
