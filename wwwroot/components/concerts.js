import { esc, formatDate } from '../utils.js';

export function renderConcerts(concerts, bandData) {
  const historic = [...concerts].sort((a,b) => new Date(b.date)-new Date(a.date));

  const concertCard = (c) => `
    <article class="concert-card">
      <div class="concert-card-date">
        <span class="ccd-day">${new Date(c.date).getDate()}</span>
        <span class="ccd-month">${new Date(c.date).toLocaleDateString('it-IT',{month:'short'})}</span>
        <span class="ccd-year">${new Date(c.date).getFullYear()}</span>
      </div>
      <div class="concert-card-body">
        <h3 class="concert-venue">${esc(c.venue)}</h3>
        <p class="concert-location">📍 ${esc(c.city)}, ${esc(c.country)}</p>
        ${c.tour ? `<p class="concert-tour">🎸 ${esc(c.tour)}</p>` : ''}
        ${c.attendance ? `<p class="concert-attendance">👥 ${c.attendance.toLocaleString('it-IT')} presenti</p>` : ''}
        ${c.notes ? `<p class="concert-notes">${esc(c.notes)}</p>` : ''}
        ${c.setlist?.length ? `
          <div class="accordion-group">
            <button class="accordion-header">Setlist (${c.setlist.length} canzoni) <span class="acc-arrow">▾</span></button>
            <div class="accordion-body">
              <ol class="setlist">
                ${c.setlist.map((s,i) => `<li>${i+1}. ${esc(s)}</li>`).join('')}
              </ol>
            </div>
          </div>` : ''}
      </div>
    </article>`;

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Live Storici</h1>
        <p class="page-subtitle">${historic.length} concerti indimenticabili</p>
      </div>
    </div>

    <div class="container section">
      <div class="concerts-list">
        ${historic.map(c => concertCard(c)).join('')}
      </div>
    </div>
  `;
}
