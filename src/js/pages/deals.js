import '../../css/base.css';
import '../../css/layout.css';
import '../../css/components.css';
import '../../css/responsive.css';
import '../../css/pages/deals.css';

import { renderHeader } from '../components/Header.js';
import { renderFooter } from '../components/Footer.js';

import { getGameDeals } from '../api/cheapshark.js';
import { getGiveaways } from '../api/gamerpower.js';

const app = document.querySelector('#app');

app.innerHTML = `
  ${renderHeader('deals')}

  <main>
    <div class="container">
      <section class="deals-section">
        <h1 class="section-title">Deals & Giveaways</h1>

        <p class="section-description">
          Find great gaming deals and discover free games.
        </p>

        <section class="deals-category">
  <h2 class="deals-category-title">PC Game Deals</h2>

  <div class="deals-grid" id="giveaways-results" aria-live="polite" aria-busy="true">
    <p>Loading game deals...</p>
  </div>
</section>

<section class="deals-category">
  <h2 class="deals-category-title">Free Giveaways</h2>

  <div class="deals-grid" id="giveaways-results">
    <p>Loading giveaways...</p>
  </div>
</section>
      </section>
    </div>
  </main>

  ${renderFooter()}
`;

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

async function loadGameDeals() {
  const dealsResults = document.querySelector('#deals-results');

  try {
    const deals = await getGameDeals();

    if (deals.length === 0) {
      dealsResults.innerHTML = '<p>No game deals found.</p>';
      return;
    }

    dealsResults.innerHTML = deals
      .map(
        (deal) => `
          <article class="deal-card">
            <img src="${escapeHTML(deal.image)}" alt="${escapeHTML(deal.title)}">

            <div class="deal-card-content">
              <h3 class="deal-card-title">${escapeHTML(deal.title)}</h3>

              <div class="deal-prices">
                <span class="deal-original-price">$${escapeHTML(deal.normalPrice)}</span>
                <span class="deal-sale-price">$${escapeHTML(deal.salePrice)}</span>
                <span class="deal-discount">${Math.round(Number(deal.discount))}% OFF</span>
              </div>

              <a
                class="btn btn-primary"
                href="${escapeHTML(deal.dealURL)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Deal
              </a>
            </div>
          </article>
        `,
      )
      .join('');
  } catch (error) {
    console.error('Unable to load game deals:', error);
    dealsResults.innerHTML = '<p>Unable to load game deals. Please try again later.</p>';
  } finally {
    dealsResults.setAttribute('aria-busy', 'false');
  }
}

async function loadGiveaways() {
  const giveawaysResults = document.querySelector('#giveaways-results');

  try {
    const giveaways = await getGiveaways();

    if (giveaways.length === 0) {
      giveawaysResults.innerHTML = '<p>No giveaways are currently available.</p>';
      return;
    }

    giveawaysResults.innerHTML = giveaways
      .map(
        (giveaway) => `
          <article class="deal-card">
            <img src="${escapeHTML(giveaway.image)}" alt="${escapeHTML(giveaway.title)}">

            <div class="deal-card-content">
              <h3 class="deal-card-title">${escapeHTML(giveaway.title)}</h3>

              <p class="giveaway-description">
                ${escapeHTML(giveaway.description)}
              </p>

              <p class="giveaway-platforms">
                Platforms: ${escapeHTML(giveaway.platforms)}
              </p>

              <a
                class="btn btn-primary"
                href="${escapeHTML(giveaway.giveawayURL)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Free Game
              </a>
            </div>
          </article>
        `,
      )
      .join('');
  } catch (error) {
    console.error('Unable to load giveaways:', error);
    giveawaysResults.innerHTML = '<p>Unable to load giveaways. Please try again later.</p>';
  } finally {
    giveawaysResults.setAttribute('aria-busy', 'false');
  }
}

loadGameDeals();
loadGiveaways();
