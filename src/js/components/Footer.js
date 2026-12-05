export function renderFooter() {
  return `
    <footer class="site-footer" aria-label="Site footer">
      <div class="container">
        <p>
          &copy; ${new Date().getFullYear()} GameHub.
          All rights reserved.
        </p>
      </div>
    </footer>
  `;
}
