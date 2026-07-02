import { esc, img } from '../utils.js';

export function renderBiography(bio, bandData) {
  const activeMembers = (bio.members || []).filter(m => m.active !== false);
  const formerMembers = (bio.members || []).filter(m => m.active === false);

  return `
    <div class="page-header">
      <div class="container">
        <h1 class="page-title">Biografia</h1>
        <p class="page-subtitle">La storia di ${esc(bandData.name)}</p>
      </div>
    </div>

    <div class="container section">

      <!-- Story -->
      ${bio.story ? `
        <div class="bio-story">
          ${bio.story.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}
        </div>` : ''}

      <!-- Timeline -->
      ${bio.timeline?.length ? `
        <h2 class="section-title" style="margin-top:64px">Timeline</h2>
        <div class="timeline">
          ${bio.timeline.map(event => `
            <div class="timeline-item">
              <div class="timeline-year">${event.year}</div>
              <div class="timeline-dot"></div>
              <div class="timeline-content">${esc(event.event)}</div>
            </div>`).join('')}
        </div>` : ''}

      <!-- Active members -->
      ${activeMembers.length ? `
        <h2 class="section-title" style="margin-top:64px">Membri Attuali</h2>
        <div class="members-grid">
          ${activeMembers.map(m => memberCard(m)).join('')}
        </div>` : ''}

      <!-- Former members -->
      ${formerMembers.length ? `
        <h2 class="section-title" style="margin-top:64px">Membri Storici</h2>
        <div class="members-grid">
          ${formerMembers.map(m => memberCard(m, true)).join('')}
        </div>` : ''}

      <!-- Awards -->
      ${bio.awards?.length ? `
        <h2 class="section-title" style="margin-top:64px">Premi & Riconoscimenti</h2>
        <div class="awards-list">
          ${bio.awards.map(a => `
            <div class="award-item">
              <span class="award-year">${a.year}</span>
              <span class="award-name">${esc(a.award)}</span>
            </div>`).join('')}
        </div>` : ''}

    </div>
  `;
}

function memberCard(m, former = false) {
  return `
    <div class="member-card ${former ? 'member-former' : ''}">
      <div class="member-photo">
        ${img(m.photo ? `bands/metallica/${m.photo}` : null, m.name)}
      </div>
      <div class="member-info">
        <h3 class="member-name">${esc(m.name)}</h3>
        <p class="member-role">${esc(m.role)}</p>
        <p class="member-years">${m.since}${m.until ? ` – ${m.until}` : ' – oggi'}</p>
        ${m.bio ? `<p class="member-bio">${esc(m.bio)}</p>` : ''}
      </div>
    </div>`;
}
