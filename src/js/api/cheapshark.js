const CHEAPSHARK_API_URL = 'https://www.cheapshark.com/api/1.0';

export async function getGameDeals() {
  const response = await fetch(`${CHEAPSHARK_API_URL}/deals?storeID=1&upperPrice=30&pageSize=8`);

  if (!response.ok) {
    throw new Error('Unable to fetch game deals.');
  }

  const deals = await response.json();

  return deals.map((deal) => ({
    id: deal.dealID,
    title: deal.title,
    image: deal.thumb,
    normalPrice: deal.normalPrice,
    salePrice: deal.salePrice,
    discount: deal.savings,
    storeID: deal.storeID,
    dealURL: `https://www.cheapshark.com/redirect?dealID=${deal.dealID}`,
  }));
}

const GAMERPOWER_API_URL = 'https://www.gamerpower.com/api';

export async function getGiveaways() {
  const response = await fetch(`${GAMERPOWER_API_URL}/giveaways`);

  if (!response.ok) {
    throw new Error('Unable to fetch game giveaways.');
  }

  const giveaways = await response.json();

  return giveaways.slice(0, 8).map((giveaway) => ({
    id: giveaway.id,
    title: giveaway.title,
    image: giveaway.thumbnail,
    description: giveaway.description,
    platforms: giveaway.platforms,
    endDate: giveaway.end_date,
    worth: giveaway.worth,
    giveawayURL: giveaway.open_giveaway_url,
  }));
}
