// ============================================================
// utils.js — Shared utilities for RockAndCSS
// ============================================================

// In-memory JSON cache to avoid repeated fetches in the same session
const _cache = new Map();

/**
 * Fetch a JSON file, returning cached result if already loaded.
 */
export async function fetchJSON(url) {
  if (_cache.has(url)) return _cache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} — ${url}`);
  const data = await res.json();
  _cache.set(url, data);
  return data;
}



/**
 * Navigate to a hash route.
 */
export function navigate(hash) {
  window.location.hash = hash;
}

/**
 * Read the current hash route (strips the leading #).
 */
export function getCurrentRoute() {
  return window.location.hash.slice(1) || '/';
}

/**
 * Format an ISO date string in Italian locale.
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('it-IT', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Format a date showing only month and year.
 */
export function formatMonthYear(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('it-IT', {
      year: 'numeric', month: 'long',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Escape HTML special characters to prevent XSS.
 */
export function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Return an <img> tag with a fallback placeholder on error.
 */
export function img(src, alt = '', cls = '') {
  const escaped = esc(alt);
  const clsAttr = cls ? ` class="${cls}"` : '';
  if (!src) {
    return `<img src="assets/placeholder.jpg" alt="${escaped}"${clsAttr}>`;
  }
  return `<img src="${src}" alt="${escaped}"${clsAttr} onerror="this.onerror=null;this.src='assets/placeholder.jpg'">`;
}

/**
 * Convert raw lyrics text into formatted HTML.
 * - [Section] markers become styled headings
 * - Double newlines become paragraph breaks
 * - Single newlines become <br>
 */
export function formatLyrics(text) {
  if (!text) return '<p>Testo non disponibile.</p>';
  const escaped = esc(text);
  return '<p class="lyrics-verse">' +
    escaped
      .replace(/\[([^\]]+)\]/g, '</p><p class="lyrics-section-label">[$1]</p><p class="lyrics-verse">')
      .replace(/\n\n/g, '</p><p class="lyrics-verse">')
      .replace(/\n/g, '<br>') +
    '</p>';
}

/**
 * Compute the decade of a year (e.g. 1986 → '1980s').
 */
export function decade(year) {
  if (!year) return 'Unknown';
  return `${Math.floor(year / 10) * 10}s`;
}

/**
 * Sleep for ms milliseconds (for CSS transition timing).
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
