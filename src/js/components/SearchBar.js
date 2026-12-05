function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

export function renderSearchBar({ placeholder = 'Search games...', inputId = 'game-search' } = {}) {
  const safePlaceholder = escapeHTML(placeholder);
  const safeInputId = escapeHTML(inputId);

  return `
    <form class="search-form" role="search" aria-label="Search games">
      <label class="visually-hidden" for="${safeInputId}">
        Search games
      </label>

      <input
        type="search"
        id="${safeInputId}"
        class="form-input search-input"
        name="search"
        placeholder="${safePlaceholder}"
        autocomplete="off"
      />

      <button type="submit" class="btn btn-primary">
        Search
      </button>
    </form>
  `;
}
