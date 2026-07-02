export function renderNotFound() {
  return `
    <div class="error-state">
      <div class="error-code">404</div>
      <h2>Pagina non trovata</h2>
      <p>La pagina che cerchi non esiste o è stata spostata.</p>
      <a href="#/" class="btn btn-primary">← Torna alla Home</a>
    </div>
  `;
}
