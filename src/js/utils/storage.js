const LIBRARY_KEY = 'gamehub-library';
const VALID_STATUSES = ['Planned', 'Playing', 'Completed'];

export function getLibrary() {
  try {
    const library = localStorage.getItem(LIBRARY_KEY);

    if (!library) {
      return [];
    }

    const parsedLibrary = JSON.parse(library);

    return Array.isArray(parsedLibrary) ? parsedLibrary : [];
  } catch (error) {
    console.error('Unable to load library:', error);
    return [];
  }
}

export function saveLibrary(library) {
  try {
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(library));
    return true;
  } catch (error) {
    console.error('Unable to save library:', error);
    return false;
  }
}

export function addGameToLibrary(game, status = 'Planned') {
  if (!game || game.id === undefined || game.id === null) {
    throw new Error('A valid game is required.');
  }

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
  if (!VALID_STATUSES.includes(status)) {
    throw new Error('Invalid game status.');
  }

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

    if (!wishlist) {
      return [];
    }

    const parsedWishlist = JSON.parse(wishlist);

    return Array.isArray(parsedWishlist) ? parsedWishlist : [];
  } catch (error) {
    console.error('Unable to load wishlist:', error);
    return [];
  }
}

export function saveWishlist(wishlist) {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    return true;
  } catch (error) {
    console.error('Unable to save wishlist:', error);
    return false;
  }
}

export function addGameToWishlist(game) {
  if (!game || game.id === undefined || game.id === null) {
    throw new Error('A valid game is required.');
  }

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
