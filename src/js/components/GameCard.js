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

export function renderGameCard(game, rank = null) {
  const { id, title, image, rating, released, genres = [] } = game;

  const safeRank = Number.isInteger(rank) && rank > 0 ? rank : null;

  const safeTitle = escapeHTML(title);
  const safeImage =
    typeof image === 'string' && (/^https?:\/\//i.test(image) || image.startsWith('/images/'))
      ? escapeHTML(image)
      : '';

  const genreLabels = genres
    .map((genre) => `<span class="badge">${escapeHTML(genre)}</span>`)
    .join('');

  const imageMarkup = safeImage
    ? `
      <img
        class="game-card-image"
        src="${safeImage}"
        alt="${safeTitle}"
        loading="lazy"
      />
    `
    : `
      <div class="game-card-placeholder" aria-hidden="true">
        <span>GAMEHUB</span>
      </div>
    `;

  return `
    <article class="card game-card">
  ${safeRank ? `<span class="game-card-rank" aria-label="Rank ${safeRank}">#${safeRank}</span>` : ''}

  <a href="/game.html?id=${encodeURIComponent(id)}">
        ${imageMarkup}

        <div class="card-content">
          <h3 class="card-title">${safeTitle}</h3>

          <div class="game-card-meta">
            <span class="game-rating">
              ★ ${rating ?? 'N/A'}
            </span>
          </div>

          <div class="game-card-genres">
            ${genreLabels}
            
            <span class="game-release">
              Release date: ${escapeHTML(released || 'Unknown')}
            </span>
          </div>
          
        </div>
      </a>
    </article>
  `;
}
