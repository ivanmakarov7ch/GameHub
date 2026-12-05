import '../../css/base.css';
import '../../css/layout.css';
import '../../css/components.css';
import '../../css/responsive.css';
import '../../css/pages/top-games.css';

import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { renderGameCard } from '../components/GameCard.js';
import { getTop100Games } from '../api/rawg.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderHeader('explore')}

  <main>
    <div class="container">
      <section class="top-100-section">
        <h1 class="section-title">Top 100 Games of All Time</h1>

        <p class="section-description">
          Explore the 100 highest-rated games according to RAWG.
        </p>

        <div id="top-100-count"></div>

        <div class="game-grid" id="top-100-games" aria-live="polite" aria-busy="true">
          <p>Loading top 100 games...</p>
        </div>
      </section>
    </div>
  </main>

  ${renderFooter()}
`;

async function loadTop100Games() {
  const gamesContainer = document.querySelector('#top-100-games');
  const gamesCount = document.querySelector('#top-100-count');

  try {
    const games = await getTop100Games();

    if (games.length === 0) {
      gamesContainer.innerHTML = '<p>No games found.</p>';
      return;
    }

    gamesCount.textContent = `Showing ${games.length} games`;

    gamesContainer.innerHTML = games.map((game, index) => renderGameCard(game, index + 1)).join('');
  } catch (error) {
    console.error('Unable to load top 100 games:', error);

    gamesContainer.innerHTML =
      '<p>We could not load the top 100 games. Please try again later.</p>';
  } finally {
    gamesContainer.setAttribute('aria-busy', 'false');
  }
}

loadTop100Games();
