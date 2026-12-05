import '../../css/base.css';
import '../../css/layout.css';
import '../../css/components.css';
import '../../css/responsive.css';
import '../../css/pages/library.css';

import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { renderGameCard } from '../components/GameCard.js';

import {
  getLibrary,
  removeGameFromLibrary,
  updateGameStatus,
  getWishlist,
  removeGameFromWishlist,
} from '../utils/storage.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderHeader('library')}

  <main>
    <div class="container">
      <section class="library-section">
        <h1 class="section-title">My Library</h1>

        <p class="section-description">
          Organize and manage your personal game collection.
        </p>

        <div
          class="game-grid"
          id="library-games"
          aria-live="polite"
          aria-busy="false"
        >
          <p>Your saved games will appear here.</p>
        </div>

        <section class="wishlist-section">
          <h2 class="section-title">My Wishlist</h2>

          <p class="section-description">
            Keep track of games you want to play in the future.
          </p>

          <div
            class="game-grid"
            id="wishlist-games"
            aria-live="polite"
            aria-busy="false"
          >
            <p>Your wishlist is empty.</p>
          </div>
        </section>
      </section>
    </div>
  </main>

  ${renderFooter()}
`;

function renderLibrary() {
  const libraryGames = document.querySelector('#library-games');
  const games = getLibrary();

  if (games.length === 0) {
    libraryGames.innerHTML = '<p>Your library is empty. Explore games and add some!</p>';
    return;
  }

  libraryGames.innerHTML = games
    .map((game) => {
      const status = ['Planned', 'Playing', 'Completed'].includes(game.status)
        ? game.status
        : 'Planned';

      return `
        <div class="library-game">
          ${renderGameCard(game)}

          <div class="library-game-controls">
            <label for="status-${game.id}">Status:</label>

            <select
              id="status-${game.id}"
              class="library-status status-${status.toLowerCase()}"
            >
              <option value="Playing" ${status === 'Playing' ? 'selected' : ''}>Playing</option>
              <option value="Completed" ${status === 'Completed' ? 'selected' : ''}>Completed</option>
              <option value="Planned" ${status === 'Planned' ? 'selected' : ''}>Planned</option>
            </select>

            <button
              class="btn btn-secondary remove-game"
              data-game-id="${game.id}"
              type="button"
            >
              Remove
            </button>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderWishlist() {
  const wishlistGames = document.querySelector('#wishlist-games');
  const games = getWishlist();

  if (games.length === 0) {
    wishlistGames.innerHTML = '<p>Your wishlist is empty. Add games from Explore!</p>';
    return;
  }

  wishlistGames.innerHTML = games
    .map(
      (game) => `
        <div class="library-game">
          ${renderGameCard(game)}

          <div class="library-game-controls">
            <button
              class="btn btn-secondary remove-wishlist"
              data-game-id="${game.id}"
              type="button"
            >
              Remove from Wishlist
            </button>
          </div>
        </div>
      `,
    )
    .join('');
}

renderLibrary();
renderWishlist();

document.querySelector('#library-games').addEventListener('change', (event) => {
  if (event.target.classList.contains('library-status')) {
    const gameId = event.target.id.replace('status-', '');
    const newStatus = event.target.value;

    updateGameStatus(gameId, newStatus);

    event.target.classList.remove('status-planned', 'status-playing', 'status-completed');

    event.target.classList.add(`status-${newStatus.toLowerCase()}`);
  }
});

document.querySelector('#library-games').addEventListener('click', (event) => {
  const removeButton = event.target.closest('.remove-game');

  if (!removeButton) {
    return;
  }

  removeGameFromLibrary(removeButton.dataset.gameId);
  renderLibrary();
});

document.querySelector('#wishlist-games').addEventListener('click', (event) => {
  const removeButton = event.target.closest('.remove-wishlist');

  if (!removeButton) {
    return;
  }

  removeGameFromWishlist(removeButton.dataset.gameId);
  renderWishlist();
});
