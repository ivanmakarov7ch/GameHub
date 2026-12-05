import '../../css/base.css';
import '../../css/layout.css';
import '../../css/components.css';
import '../../css/responsive.css';
import '../../css/pages/explore.css';

import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';
import { renderSearchBar } from '../components/SearchBar.js';
import { renderGameCard } from '../components/GameCard.js';
import { searchGames } from '../api/rawg.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderHeader('explore')}

  <main>
    <div class="container">
      <section class="explore-section">
        <h1 class="section-title">Explore Games</h1>

        <p class="section-description">
          Discover games across different genres and platforms.
        </p>

        ${renderSearchBar({
          placeholder: 'Search for games...',
          inputId: 'explore-search',
        })}

        <div class="search-results-header">
          <h2 class="section-title">Search Results</h2>
          <p id="results-count"></p>
        </div>

        <div id="pagination-top"></div>

        <div class="game-grid" id="game-results" aria-live="polite" aria-busy="false">
          <p>Games will appear here.</p>
        </div>

        <div id="pagination-bottom"></div>
      </section>
    </div>
  </main>

  ${renderFooter()}
`;

const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('#explore-search');
const gameResults = document.querySelector('#game-results');
const resultsCount = document.querySelector('#results-count');
const paginationTop = document.querySelector('#pagination-top');
const paginationBottom = document.querySelector('#pagination-bottom');

const PAGE_SIZE = 20;

let currentQuery = '';
let currentPage = 1;
let totalCount = 0;
let hasNext = false;
let isSearching = false;

function renderPagination() {
  if (!currentQuery) {
    paginationTop.innerHTML = '';
    paginationBottom.innerHTML = '';
    return;
  }

  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  const paginationHTML = `
    <div class="pagination">
      <button
        class="btn btn-secondary pagination-button"
        data-page="${currentPage - 1}"
        ${currentPage === 1 || isSearching ? 'disabled' : ''}
      >
        Previous
      </button>

      <span class="pagination-info">
        Page ${currentPage}${totalPages > 0 ? ` of ${totalPages}` : ''}
      </span>

      <button
        class="btn btn-secondary pagination-button"
        data-page="${currentPage + 1}"
        ${!hasNext || isSearching ? 'disabled' : ''}
      >
        Next
      </button>
    </div>
  `;

  paginationTop.innerHTML = paginationHTML;
  paginationBottom.innerHTML = paginationHTML;
}

async function loadSearchResults(page = 1) {
  if (!currentQuery || isSearching) {
    return;
  }

  currentPage = page;
  isSearching = true;

  gameResults.innerHTML = '<p>Searching games...</p>';
  resultsCount.textContent = '';
  gameResults.setAttribute('aria-busy', 'true');
  renderPagination();

  try {
    const result = await searchGames(currentQuery, currentPage, PAGE_SIZE);

    totalCount = result.count;
    hasNext = result.hasNext;

    if (result.games.length === 0) {
      gameResults.innerHTML =
        '<p>No suitable games found on this page. Try another search or page.</p>';
    } else {
      gameResults.innerHTML = result.games.map((game) => renderGameCard(game)).join('');
    }

    resultsCount.textContent = `We found ${totalCount.toLocaleString()} games for your search.`;
  } catch (error) {
    console.error('Unable to search games:', error);

    gameResults.innerHTML = '<p>Something went wrong. Please try again later.</p>';
    resultsCount.textContent = '';
  } finally {
    isSearching = false;
    gameResults.setAttribute('aria-busy', 'false');
    renderPagination();
  }
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const query = searchInput.value.trim();

  if (!query) {
    currentQuery = '';
    gameResults.innerHTML = '<p>Please enter a game title.</p>';
    resultsCount.textContent = '';
    renderPagination();
    return;
  }

  currentQuery = query;
  currentPage = 1;
  totalCount = 0;
  hasNext = false;

  loadSearchResults(1);
});

function handlePaginationClick(event) {
  const button = event.target.closest('.pagination-button');

  if (!button || button.disabled) {
    return;
  }

  const nextPage = Number(button.dataset.page);

  if (nextPage >= 1) {
    loadSearchResults(nextPage);
  }
}

paginationTop.addEventListener('click', handlePaginationClick);
paginationBottom.addEventListener('click', handlePaginationClick);
