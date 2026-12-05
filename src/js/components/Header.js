const navigationLinks = [
  { label: 'Home', href: '/', page: 'home' },
  { label: 'Explore', href: '/explore.html', page: 'explore' },
  { label: 'Deals', href: '/deals.html', page: 'deals' },
  { label: 'My Library', href: '/library.html', page: 'library' },
];

export function renderHeader(activePage = 'home') {
  const navigation = navigationLinks
    .map((link) => {
      const isActive = link.page === activePage;

      return `
        <a
          href="${link.href}"
          class="nav-link${isActive ? ' active' : ''}"
          ${isActive ? 'aria-current="page"' : ''}
        >
          ${link.label}
        </a>
      `;
    })
    .join('');

  return `
    <header class="site-header">
      <div class="container header-container">
        <a href="/" class="site-logo" aria-label="GameHub Home">
          Game<span>Hub</span>
        </a>

        <button
          class="menu-toggle"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="main-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          class="main-navigation"
          id="main-navigation"
          aria-label="Main navigation"
        >
          ${navigation}
        </nav>
      </div>
    </header>
  `;
}

function closeMenu() {
  const navigation = document.querySelector('#main-navigation');
  const menuButton = document.querySelector('.menu-toggle');

  navigation?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation menu');
}

document.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const menuButton = event.target.closest('.menu-toggle');

  if (menuButton) {
    const navigation = document.querySelector('#main-navigation');
    const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';

    menuButton.setAttribute('aria-expanded', String(!isExpanded));
    menuButton.setAttribute(
      'aria-label',
      isExpanded ? 'Open navigation menu' : 'Close navigation menu',
    );

    navigation?.classList.toggle('is-open', !isExpanded);
    return;
  }

  if (event.target.closest('.nav-link')) {
    closeMenu();
    return;
  }

  if (!event.target.closest('.site-header')) {
    closeMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMenu();
  }
});
