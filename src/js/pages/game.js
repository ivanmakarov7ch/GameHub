import '../../css/base.css';
import '../../css/layout.css';
import '../../css/components.css';
import '../../css/responsive.css';
import '../../css/pages/game.css';

import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { getGameDetails } from '../api/rawg.js';

import { addGameToLibrary, getLibrary, addGameToWishlist, getWishlist } from '../utils/storage.js';

const app = document.querySelector('#app');

const params = new URLSearchParams(window.location.search);
const gameId = params.get('id');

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

app.innerHTML = `
  ${renderHeader('explore')}

  <main>
    <div class="container">
      <section class="game-details" id="game-details" aria-live="polite" aria-busy="true">
        <p>Loading game details...</p>
      </section>
    </div>
  </main>

  ${renderFooter()}
`;

async function loadGameDetails() {
  const gameDetails = document.querySelector('#game-details');

  if (!gameId) {
    gameDetails.innerHTML = '<p>No game was selected.</p>';
    gameDetails.setAttribute('aria-busy', 'false');
    return;
  }

  try {
    gameDetails.innerHTML = '<p>Loading game details...</p>';

    const game = await getGameDetails(gameId);
    if (!game || !game.id || !game.name) {
      throw new Error('Invalid game data received from RAWG.');
    }

    const genres = (game.genres ?? []).map((genre) => genre.name).filter(Boolean);

    const platforms = (game.platforms ?? []).map((item) => item.platform.name).filter(Boolean);

    const safeImage =
      typeof game.background_image === 'string' && /^https:\/\//i.test(game.background_image)
        ? escapeHTML(game.background_image)
        : '';

    gameDetails.innerHTML = `
      <div class="game-details-content">
        <div class="game-details-hero">
          ${
            safeImage
              ? `<img
                  src="${safeImage}"
                  alt="${escapeHTML(game.name)}"
                  class="game-details-image"
                  loading="lazy"
                  decoding="async"
                />`
              : ''
          }

          <div class="game-details-info">
            <h1>${escapeHTML(game.name)}</h1>

            <div class="game-details-meta">
              <span>★ ${escapeHTML(game.rating || 'N/A')}</span>
              <span>Released: ${escapeHTML(game.released || 'Unknown')}</span>
            </div>

            <div class="game-details-genres">
              ${genres.map((genre) => `<span class="badge">${escapeHTML(genre)}</span>`).join('')}
            </div>
            <button
  class="btn btn-primary"
  id="add-to-library-btn"
  aria-live="polite"
  ${getLibrary().some((item) => String(item.id) === String(game.id)) ? 'disabled' : ''}
>
  ${
    getLibrary().some((item) => String(item.id) === String(game.id))
      ? 'Already in My Library'
      : 'Add to My Library'
  }
</button>
<button
  class="btn btn-secondary"
  id="add-to-wishlist-btn"
  aria-live="polite"
  ${getWishlist().some((item) => String(item.id) === String(game.id)) ? 'disabled' : ''}
>
  ${
    getWishlist().some((item) => String(item.id) === String(game.id))
      ? 'Already in Wishlist'
      : 'Add to Wishlist'
  }
</button>
          </div>
        </div>

        <section class="game-details-section">
          <h2>About the Game</h2>
          <p>${escapeHTML(game.description_raw || 'No description available.')}</p>
        </section>

        <section class="game-details-section">
          <h2>Platforms</h2>
          <div class="game-details-platforms">
            ${
              platforms.length
                ? platforms
                    .map((platform) => `<span class="badge">${escapeHTML(platform)}</span>`)
                    .join('')
                : '<p>Platform information unavailable.</p>'
            }
          </div>
        </section>
      </div>
    `;
    const addButton = document.querySelector('#add-to-library-btn');

    addButton.addEventListener('click', () => {
      addGameToLibrary(game);

      addButton.textContent = 'Added to My Library';
      addButton.disabled = true;
    });
    const wishlistButton = document.querySelector('#add-to-wishlist-btn');

    wishlistButton.addEventListener('click', () => {
      addGameToWishlist(game);

      wishlistButton.textContent = 'Added to Wishlist';
      wishlistButton.disabled = true;
    });
  } catch (error) {
    console.error('Unable to load game details:', error);

    gameDetails.innerHTML = `
    <p>
      We couldn't load this game.
      Please check your connection or try another game.
    </p>
  `;
  } finally {
    gameDetails.setAttribute('aria-busy', 'false');
  }
}

loadGameDetails();
