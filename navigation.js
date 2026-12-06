/* Section routing and desktop/mobile menu behavior for the FNDR root app. */
(() => {
  const menu = document.getElementById('menu-button');
  const sidebar = document.getElementById('sidebar');
  const shell = document.getElementById('app-shell');
  const nav = document.querySelector('.main-nav');

  function closeMenu() {
    sidebar?.classList.remove('open');
    shell?.classList.remove('sidebar-collapsed');
    menu?.setAttribute('aria-expanded', 'false');
  }

  function scrollToSection(section) {
    const targets = {
      home: document.querySelector('.welcome-row'),
      discover: document.querySelector('.section-heading:not(.search-heading)'),
      saved: document.querySelector('.section-heading:not(.search-heading)'),
      searches: document.querySelector('.searches-section'),
      support: document.getElementById('support')
    };
    const target = targets[section];
    if (!target) return;

    if (section === 'saved') {
      document.querySelector('.nav-link[data-view="saved"]')?.click();
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else if (section === 'discover') {
      document.querySelector('.nav-link[data-view="discover"]')?.click();
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else {
      if (section === 'home') document.querySelector('.nav-link[data-view="home"]')?.click();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    nav?.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active',
        link.dataset.sectionTarget === section ||
        (section === 'discover' && link.dataset.view === 'discover') ||
        (section === 'saved' && link.dataset.view === 'saved') ||
        (section === 'home' && link.dataset.view === 'home'));
    });
  }

  if (nav && !nav.querySelector('[data-section-target="searches"]')) {
    [['searches', '▤', 'Your searches'], ['support', '✳', 'Support FNDR']].forEach(([target, icon, label]) => {
      const link = document.createElement('a');
      link.className = 'nav-link';
      link.href = target === 'searches' ? '#searches' : '#support';
      link.dataset.sectionTarget = target;
      link.innerHTML = `<span class="nav-icon" aria-hidden="true">${icon}</span>${label}`;
      nav.append(link);
    });
  }

  menu?.addEventListener('click', () => {
    if (window.innerWidth <= 700) {
      const open = !sidebar.classList.contains('open');
      sidebar.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', String(open));
    } else {
      const collapsed = !shell.classList.contains('sidebar-collapsed');
      shell.classList.toggle('sidebar-collapsed', collapsed);
      menu.setAttribute('aria-expanded', String(!collapsed));
    }
  });

  document.addEventListener('click', event => {
    const sectionLink = event.target.closest('[data-section-target]');
    if (sectionLink) {
      event.preventDefault();
      scrollToSection(sectionLink.dataset.sectionTarget);
      closeMenu();
      return;
    }

    const viewLink = event.target.closest('.main-nav [data-view], .profile-nav [data-profile]');
    if (viewLink) {
      const section = viewLink.dataset.view === 'home' ? 'home' : viewLink.dataset.view === 'saved' ? 'saved' : 'discover';
      requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(section)));
      closeMenu();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', event => {
    if (window.innerWidth <= 700 && sidebar?.classList.contains('open') && !sidebar.contains(event.target) && !menu?.contains(event.target)) closeMenu();
  });
})();
