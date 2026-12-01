const LIBRARY_KEY = 'gamehub-library';

export function getLibrary() {
  try {
    const library = localStorage.getItem(LIBRARY_KEY);
    return library ? JSON.parse(library) : [];
  } catch (error) {
    console.error('Unable to load library:', error);
    return [];
  }
}

export function saveLibrary(library) {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(library));
  } catch (error) {
    console.error('Unable to save library:', error);
  }
}

export function addGameToLibrary(game, status = 'Planned') {
  const library = getLibrary();

  const savedGame = {
    id: game.id,
    title: game.name ?? game.title ?? '',
    image: game.background_image ?? game.image ?? '',
    released: game.released ?? '',
    rating: game.rating ?? null,
    genres: (game.genres ?? [])
      .map((genre) => (typeof genre === 'string' ? genre : genre.name))
      .filter(Boolean),
    status,
  };

  const existingIndex = library.findIndex((item) => String(item.id) === String(game.id));

  if (existingIndex !== -1) {
    library[existingIndex] = {
      ...library[existingIndex],
      ...savedGame,
    };
  } else {
    library.push(savedGame);
  }

  saveLibrary(library);
  return library;
}

export function removeGameFromLibrary(gameId) {
  const library = getLibrary();
  const updatedLibrary = library.filter((game) => String(game.id) !== String(gameId));

  saveLibrary(updatedLibrary);
  return updatedLibrary;
}

export function updateGameStatus(gameId, status) {
  const library = getLibrary();

  const game = library.find((item) => String(item.id) === String(gameId));

  if (!game) {
    return library;
  }

  game.status = status;
  saveLibrary(library);

  return library;
}

const WISHLIST_KEY = 'gamehub-wishlist';

export function getWishlist() {
  try {
    const wishlist = localStorage.getItem(WISHLIST_KEY);
    return wishlist ? JSON.parse(wishlist) : [];
  } catch (error) {
    console.error('Unable to load wishlist:', error);
    return [];
  }
}

export function saveWishlist(wishlist) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  } catch (error) {
    console.error('Unable to save wishlist:', error);
  }
}

export function addGameToWishlist(game) {
  const wishlist = getWishlist();

  const alreadyExists = wishlist.some((item) => String(item.id) === String(game.id));

  if (alreadyExists) {
    return wishlist;
  }

  wishlist.push({
    id: game.id,
    title: game.name ?? game.title ?? '',
    image: game.background_image ?? game.image ?? '',
    released: game.released ?? '',
    rating: game.rating ?? null,
    genres: (game.genres ?? [])
      .map((genre) => (typeof genre === 'string' ? genre : genre.name))
      .filter(Boolean),
  });

  saveWishlist(wishlist);
  return wishlist;
}

export function removeGameFromWishlist(gameId) {
  const wishlist = getWishlist();

  const updatedWishlist = wishlist.filter((game) => String(game.id) !== String(gameId));

  saveWishlist(updatedWishlist);
  return updatedWishlist;
}
