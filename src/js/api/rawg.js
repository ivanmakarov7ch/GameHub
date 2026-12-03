const RAWG_API_URL = 'https://api.rawg.io/api';

// FILTER FROM ADULT CONTENT
const blockedTerms = /\b(hentai|porn|pornographic|nsfw|erotic|sex game|sexual content)\b/i;

function isAppropriateGame(game) {
  const title = game.name ?? '';

  const tags = (game.tags ?? []).map((tag) => `${tag.name} ${tag.slug}`).join(' ');

  return !blockedTerms.test(`${title} ${tags}`);
}

// GET API AFTER FILTER!
export async function getPopularGames(pageSize = 8) {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const params = new URLSearchParams({
    key: apiKey,
    page_size: String(pageSize * 2),
    ordering: '-rating',
  });

  const response = await fetch(`${RAWG_API_URL}/games?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  const data = await response.json();

  return (data.results ?? [])
    .filter(isAppropriateGame)
    .map((game) => ({
      id: game.id,
      title: game.name,
      image: game.background_image,
      rating: game.rating,
      released: game.released,
      genres: (game.genres ?? []).map((genre) => genre.name),
    }))
    .slice(0, pageSize);
}

// GET RECENTLY RELEASED GAMES
export async function getRecentlyReleasedGames(pageSize = 8) {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const params = new URLSearchParams({
    key: apiKey,
    page_size: String(pageSize * 2),
    ordering: '-released',
    dates: '2025-01-01,2026-12-31',
  });

  const response = await fetch(`${RAWG_API_URL}/games?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  const data = await response.json();

  return (data.results ?? [])
    .filter(isAppropriateGame)
    .map((game) => ({
      id: game.id,
      title: game.name,
      image: game.background_image,
      rating: game.rating,
      released: game.released,
      genres: (game.genres ?? []).map((genre) => genre.name),
    }))
    .slice(0, pageSize);
}

// GET FEATURED GAMES FROM MAJOR GAMING COMPANIES
export async function getFeaturedGames(pageSize = 8) {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const publisherSlugs = [
    'rockstar-games',
    'activision',
    'ubisoft',
    'microsoft-studios',
    'electronic-arts',
    'sony-computer-entertainment',
    'nintendo',
    'cd-projekt-red',
  ];

  const developerSlugs = ['fromsoftware', 'rockstar-north', 'cd-projekt-red'];

  async function fetchCompanyGames(filter, slugs) {
    const params = new URLSearchParams({
      key: apiKey,
      [filter]: slugs.join(','),
      page_size: '40',
      ordering: '-added',
      dates: '2020-01-01,2026-12-31',
    });

    const response = await fetch(`${RAWG_API_URL}/games?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`RAWG API error: ${response.status}`);
    }

    const data = await response.json();

    return data.results ?? [];
  }

  const [publisherGames, developerGames] = await Promise.all([
    fetchCompanyGames('publishers', publisherSlugs),
    fetchCompanyGames('developers', developerSlugs),
  ]);

  const uniqueGames = new Map();

  [...publisherGames, ...developerGames].filter(isAppropriateGame).forEach((game) => {
    if (!uniqueGames.has(game.id)) {
      uniqueGames.set(game.id, game);
    }
  });

  return [...uniqueGames.values()]
    .sort((a, b) => {
      const popularityDifference = (b.added ?? 0) - (a.added ?? 0);

      if (popularityDifference !== 0) {
        return popularityDifference;
      }

      return new Date(b.released) - new Date(a.released);
    })
    .slice(0, pageSize)
    .map((game) => ({
      id: game.id,
      title: game.name,
      image: game.background_image,
      rating: game.rating,
      released: game.released,
      genres: (game.genres ?? []).map((genre) => genre.name),
    }));
}

// GET TOP 10 HIGHEST-RATED GAMES
export async function getTopRatedGames(pageSize = 10) {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const params = new URLSearchParams({
    key: apiKey,
    page_size: String(pageSize * 2),
    ordering: '-rating',
  });

  const response = await fetch(`${RAWG_API_URL}/games?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  const data = await response.json();

  return (data.results ?? [])
    .filter(isAppropriateGame)
    .map((game) => ({
      id: game.id,
      title: game.name,
      image: game.background_image,
      rating: game.rating,
      released: game.released,
      genres: (game.genres ?? []).map((genre) => genre.name),
    }))
    .slice(0, pageSize);
}

// GET TOP 100 HIGHEST-RATED GAMES
export async function getTop100Games() {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const games = [];
  const addedGameIds = new Set();

  let page = 1;

  while (games.length < 100) {
    const params = new URLSearchParams({
      key: apiKey,
      page_size: '40',
      page: String(page),
      ordering: '-rating',
    });

    const response = await fetch(`${RAWG_API_URL}/games?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`RAWG API error: ${response.status}`);
    }

    const data = await response.json();

    const suitableGames = (data.results ?? [])
      .filter(isAppropriateGame)
      .filter((game) => !addedGameIds.has(game.id));

    suitableGames.forEach((game) => {
      addedGameIds.add(game.id);

      games.push({
        id: game.id,
        title: game.name,
        image: game.background_image,
        rating: game.rating,
        released: game.released,
        genres: (game.genres ?? []).map((genre) => genre.name),
      });
    });

    if (!data.next || data.results.length === 0) {
      break;
    }

    page++;
  }

  return games.slice(0, 100);
}

// Explore Page
export async function searchGames(query, page = 1, pageSize = 20) {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const params = new URLSearchParams({
    key: apiKey,
    search: query,
    page_size: String(pageSize),
    page: String(page),
  });

  const response = await fetch(`${RAWG_API_URL}/games?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  const data = await response.json();

  const games = (data.results ?? []).filter(isAppropriateGame).map((game) => ({
    id: game.id,
    title: game.name,
    image: game.background_image,
    rating: game.rating,
    released: game.released,
    genres: (game.genres ?? []).map((genre) => genre.name),
  }));

  return {
    games,
    count: data.count ?? 0,
    hasNext: Boolean(data.next),
    hasPrevious: page > 1,
    page,
  };
}

// Game Details page
export async function getGameDetails(id) {
  const apiKey = import.meta.env.VITE_RAWG_API_KEY;

  if (!apiKey) {
    throw new Error('RAWG API key is missing. Check your .env file.');
  }

  const params = new URLSearchParams({
    key: apiKey,
  });

  const response = await fetch(`${RAWG_API_URL}/games/${id}?${params.toString()}`);

  if (!response.ok) {
    throw new Error(`RAWG API error: ${response.status}`);
  }

  return await response.json();
}
