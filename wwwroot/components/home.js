import { esc, img, formatDate } from '../utils.js';

export function renderHome(bandData, basePath, albums = [], concerts = [], posts = []) {
  const latestAlbum    = albums[0] || null;
  const historic       = concerts.slice(0, 3);
  const recentPosts    = posts.slice(0, 3);
  const pastCount      = concerts.filter(c => c.status === 'past').length;

  const heroBg = bandData.heroImage
    ? `style="background-image: url('${basePath}/${bandData.heroImage}');"`
    : '';

  return `
    <!-- HERO -->
    <section class="hero" ${heroBg} aria-label="Hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <p class="hero-eyebrow">Sito Fan Non Ufficiale</p>
        <h1 class="hero-title">${esc(bandData.name)}</h1>
        <p class="hero-tagline">${esc(bandData.tagline || '')}</p>
        <div class="hero-meta">
          ${bandData.founded ? `<span>Est. ${bandData.founded}</span>` : ''}
          ${bandData.origin  ? `<span>${esc(bandData.origin)}</span>`  : ''}
          ${bandData.genre   ? `<span>${bandData.genre.map(esc).join(' · ')}</span>` : ''}
        </div>
        <div class="hero-ctas">
          <a href="#/discography" class="btn btn-primary">Discografia</a>
          <a href="#/biography"   class="btn btn-outline">Biografia</a>
        </div>
      </div>
      <a href="#main-content" class="hero-scroll" aria-label="Scorri in basso">↓</a>
    </section>

    <div id="main-content">

    <!-- STATS -->
    <section class="section section-stats">
      <div class="container">
        <div class="stats-row">
          ${albums.length   ? `<div class="stat"><span class="stat-num">${albums.length}</span><span class="stat-label">Album</span></div>` : ''}
          ${bandData.founded ? `<div class="stat"><span class="stat-num">${new Date().getFullYear()-bandData.founded}+</span><span class="stat-label">Anni di musica</span></div>` : ''}
          ${pastCount        ? `<div class="stat"><span class="stat-num">${pastCount}+</span><span class="stat-label">Concerti</span></div>` : ''}
          ${posts.length     ? `<div class="stat"><span class="stat-num">${posts.length}</span><span class="stat-label">Articoli</span></div>` : ''}
        </div>
      </div>
    </section>

    <!-- LATEST ALBUM -->
    ${latestAlbum ? `
    <section class="section">
      <div class="container">
        <p class="section-eyebrow">Discografia</p>
        <h2 class="section-title">Album in evidenza</h2>
        <div class="latest-album">
          <div class="latest-album-cover">
            ${img(`${basePath}/${latestAlbum.cover}`, latestAlbum.title, 'album-img')}
          </div>
          <div class="latest-album-info">
            <span class="badge">${latestAlbum.year}</span>
            <h3 class="latest-album-title">${esc(latestAlbum.title)}</h3>
            ${latestAlbum.label ? `<p class="latest-album-label">${esc(latestAlbum.label)}</p>` : ''}
            <p class="latest-album-desc">${esc(latestAlbum.description || '')}</p>
            <div class="latest-album-actions">
              <a href="#/album/${latestAlbum.slug}" class="btn btn-primary">Tracklist &amp; Testi</a>
              <a href="#/discography" class="btn btn-ghost">Tutta la discografia →</a>
            </div>
          </div>
        </div>
      </div>
    </section>` : ''}

    <!-- HISTORIC CONCERTS -->
    ${historic.length ? `
    <section class="section section-dark">
      <div class="container">
        <p class="section-eyebrow">Archivio</p>
        <h2 class="section-title">Live Storici</h2>
        <div class="concerts-preview-grid">
          ${historic.map(c => `
            <div class="concert-preview">
              <div class="concert-date-box">
                <span class="cdb-day">${new Date(c.date).getDate()}</span>
                <span class="cdb-month">${new Date(c.date).toLocaleDateString('it-IT',{month:'short'})}</span>
                <span class="cdb-year">${new Date(c.date).getFullYear()}</span>
              </div>
              <div class="concert-preview-info">
                <strong>${esc(c.venue)}</strong>
                <span>${esc(c.city)}, ${esc(c.country)}</span>
                ${c.tour ? `<span class="tour-name">${esc(c.tour)}</span>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <div style="text-align:center;margin-top:32px;">
          <a href="#/concerts" class="btn btn-outline">Tutto l'archivio live →</a>
        </div>
      </div>
    </section>` : ''}

    <!-- LATEST BLOG -->
    ${recentPosts.length ? `
    <section class="section">
      <div class="container">
        <p class="section-eyebrow">Blog</p>
        <h2 class="section-title">Dal Blog</h2>
        <div class="blog-grid">
          ${recentPosts.map(post => `
            <article class="blog-card">
              <a href="#/blog/${post.slug}" class="blog-card-link">
                <div class="blog-card-img">
                  ${img(`${basePath}/${post.image}`, post.title)}
                  ${post.category ? `<span class="blog-cat">${esc(post.category)}</span>` : ''}
                </div>
                <div class="blog-card-body">
                  <p class="blog-meta">${formatDate(post.date)} &middot; ${esc(post.author)}</p>
                  <h3 class="blog-card-title">${esc(post.title)}</h3>
                  <p class="blog-card-summary">${esc(post.summary || '')}</p>
                  <span class="read-more">Leggi →</span>
                </div>
              </a>
            </article>`).join('')}
        </div>
        <div style="text-align:center;margin-top:32px;">
          <a href="#/blog" class="btn btn-outline">Tutti gli articoli →</a>
        </div>
      </div>
    </section>` : ''}

    </div>
  `;
}
