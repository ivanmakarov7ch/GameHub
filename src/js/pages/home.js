import '../../css/base.css';
import '../../css/layout.css';
import '../../css/components.css';
import '../../css/responsive.css';
import '../../css/pages/home.css';

import { renderGameCard } from '../components/GameCard.js';
import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { getFeaturedGames, getTopRatedGames } from '../api/rawg.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderHeader('home')}

  <main>
    <div class="container">
      <section class="home-hero">
        <h1>Discover Your Next Favorite Game</h1>

        <p>
          Explore games, find amazing deals, and organize
          your personal gaming library.
        </p>

        <a href="/explore.html" class="btn btn-primary">
          Explore Games
        </a>
      </section>

      <section class="featured-section">
        <h2 class="section-title">Featured Games</h2>

        <p class="section-description">
          Discover something new to play.
        </p>

        <div
          class="game-grid"
          id="featured-games"
          aria-live="polite"
          aria-busy="true"
        >
          <p>Loading games...</p>
        </div>
      </section>

      <section class="top-games-section">
        <h2 class="section-title">Top 10 Games of All Time</h2>

        <p class="section-description">
          Explore some of the highest-rated games on RAWG.
        </p>

        <div
          class="game-grid"
          id="top-games"
          aria-live="polite"
          aria-busy="true"
        >
          <p>Loading top games...</p>
        </div>

        <div class="top-games-action">
          <a href="/top-games.html" class="btn btn-primary">
            See Top 100 Games
          </a>
        </div>
      </section>
    </div>
  </main>

  ${renderFooter()}
`;

async function loadFeaturedGames() {
  const featuredGames = document.querySelector('#featured-games');

  try {
    const games = await getFeaturedGames(8);

    if (games.length === 0) {
      featuredGames.innerHTML = '<p>No games found.</p>';
      return;
    }

    featuredGames.innerHTML = games.map((game) => renderGameCard(game)).join('');
  } catch (error) {
    console.error('Unable to load featured games:', error);

    featuredGames.innerHTML = '<p>We could not load games right now. Please try again later.</p>';
  } finally {
    featuredGames.setAttribute('aria-busy', 'false');
  }
}

loadFeaturedGames();

async function loadTopGames() {
  const topGames = document.querySelector('#top-games');

  try {
    const games = await getTopRatedGames(10);

    if (games.length === 0) {
      topGames.innerHTML = '<p>No top games found.</p>';
      return;
    }

    topGames.innerHTML = games.map((game, index) => renderGameCard(game, index + 1)).join('');
  } catch (error) {
    console.error('Unable to load top games:', error);

    topGames.innerHTML = '<p>We could not load top games right now. Please try again later.</p>';
  } finally {
    topGames.setAttribute('aria-busy', 'false');
  }
}

loadTopGames();
