import { esc, img, formatDate } from '../utils.js';

export function renderBlogList(posts, bandData, basePath) {
  const categories = ['Tutti', ...new Set(posts.map(p => p.category).filter(Boolean))];

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Blog</h1>
        <p class="page-subtitle">Articoli fan su ${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">
      <!-- Category filter -->
      <div class="filter-bar">
        ${categories.map((cat, i) => `
          <button class="filter-btn ${i === 0 ? 'active' : ''}"
            data-filter-group="blogcat"
            data-filter-value="${i === 0 ? 'all' : esc(cat)}"
            data-filter-target=".blog-full-card">
            ${esc(cat)}
          </button>`).join('')}
      </div>

      <div class="blog-full-grid">
        ${posts.map(post => `
          <article class="blog-full-card" data-filter-blogcat="${esc(post.category || '')}">
            <a href="#/blog/${post.slug}" class="blog-full-card-link">
              <div class="blog-full-img">
                ${img(`${basePath}/${post.image}`, post.title)}
                ${post.category ? `<span class="blog-cat">${esc(post.category)}</span>` : ''}
              </div>
              <div class="blog-full-body">
                <p class="blog-meta">${formatDate(post.date)} &middot; ${esc(post.author)}</p>
                <h2 class="blog-full-title">${esc(post.title)}</h2>
                <p class="blog-full-summary">${esc(post.summary || '')}</p>
                <div class="blog-tags">
                  ${(post.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}
                </div>
                <span class="read-more">Leggi l'articolo →</span>
              </div>
            </a>
          </article>`).join('')}
      </div>
    </div>
  `;
}

export function renderBlogPost(post, bandData, basePath) {
  const bodyText = post.content || post.body || '';
  const bodyHtml = bodyText.split('\n\n').map(p => `<p>${p.replace(/\n/g,'<br>')}</p>`).join('');

  return `
    <div class="page-header">
      <div class="container">
        <a href="#/blog" class="back-link">← Blog</a>
        ${post.category ? `<span class="badge">${esc(post.category)}</span>` : ''}
        <h1 class="page-title">${esc(post.title)}</h1>
        <p class="page-subtitle">${formatDate(post.date)} &middot; ${esc(post.author)}</p>
      </div>
    </div>

    <div class="container section">
      <div class="article-layout">
        <article class="article-body">
          ${post.image ? `<div class="article-hero-img">${img(`${basePath}/${post.image}`, post.title)}</div>` : ''}
          <div class="article-content">${bodyHtml}</div>
          ${post.tags?.length ? `
            <div class="article-tags">
              ${post.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
            </div>` : ''}
          <button class="share-btn btn btn-ghost">↗ Condividi questo articolo</button>
        </article>
        <aside class="article-sidebar">
          <div class="sidebar-card">
            <h3>Autore</h3>
            <p>${esc(post.author)}</p>
          </div>
          <div class="sidebar-card">
            <h3>Pubblicato</h3>
            <p>${formatDate(post.date)}</p>
          </div>
          ${post.tags?.length ? `
            <div class="sidebar-card">
              <h3>Tag</h3>
              <div class="blog-tags">${post.tags.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>
            </div>` : ''}
          <a href="#/blog" class="btn btn-outline" style="display:block;text-align:center;margin-top:16px">← Tutti gli articoli</a>
        </aside>
      </div>
    </div>
  `;
}
