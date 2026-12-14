(() => {
  const navMenu = document.getElementById('navMenu');
  if (navMenu) {
    const mobile = window.matchMedia('(max-width: 991.98px)');
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (!mobile.matches || !navMenu.classList.contains('show')) return;
        bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false }).hide();
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
