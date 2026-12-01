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
