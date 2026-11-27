const grid = document.getElementById("link-grid");
const searchInput = document.getElementById("link-search");
const emptyState = document.getElementById("empty-state");
const countElement = document.getElementById("link-count");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderLinks(query = "") {
  const keyword = query.trim().toLocaleLowerCase("id-ID");
  const links = Array.isArray(FORM_PORTAL_LINKS) ? FORM_PORTAL_LINKS : [];

  const filtered = links.filter(link =>
    `${link.title || ""} ${link.description || ""}`
      .toLocaleLowerCase("id-ID")
      .includes(keyword)
  );

  countElement.textContent = String(links.length).padStart(2, "0");

  grid.innerHTML = filtered.map((link, index) => {
    const validUrl = typeof link.url === "string" && /^https:\/\/.+/i.test(link.url);
    const cardContent = `
      <span class="link-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="link-copy">
        <strong>${escapeHtml(link.title || "Tautan tanpa nama")}</strong>
        <small>${escapeHtml(link.description || "Klik untuk membuka tautan.")}</small>
      </span>
      <span class="link-arrow" aria-hidden="true">↗</span>
    `;

    return validUrl
      ? `<a class="portal-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="Buka ${escapeHtml(link.title)}">${cardContent}</a>`
      : `<div class="portal-link unavailable" aria-disabled="true">${cardContent}</div>`;
  }).join("");

  emptyState.hidden = filtered.length > 0;
}

searchInput.addEventListener("input", event => renderLinks(event.target.value));
document.getElementById("year").textContent = new Date().getFullYear();
renderLinks();
