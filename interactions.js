(() => {
  const toast = (message) => {
    const node = document.getElementById('toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(window.fndrToastTimer);
    window.fndrToastTimer = setTimeout(() => node.classList.remove('show'), 3600);
  };

  const menu = document.getElementById('menu-button');
  const sidebar = document.getElementById('sidebar');
  const shell = document.getElementById('app-shell');
  if (menu && sidebar) {
    menu.addEventListener('click', () => {
      const expanded = sidebar.classList.contains('open');
      menu.setAttribute('aria-expanded', String(expanded));
      shell?.classList.toggle('sidebar-collapsed', window.innerWidth > 700 && !expanded);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') { sidebar.classList.remove('open'); shell?.classList.remove('sidebar-collapsed'); menu.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('click', event => {
      if (window.innerWidth <= 700 && sidebar.classList.contains('open') && !sidebar.contains(event.target) && !menu.contains(event.target)) {
        sidebar.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.addEventListener('click', event => {
    const support = event.target.closest('[data-support]');
    if (support) {
      const choice = support.dataset.support;
      if (choice === 'offer') {
        const rawAmount = window.prompt('Enter your offer in euros. This prototype will not collect payment.');
        if (rawAmount === null) return;
        const amount = Number(rawAmount.trim().replace(',', '.'));
        if (!Number.isFinite(amount) || amount <= 0) { toast('Enter a valid amount greater than €0. No payment was made.'); return; }
        try { localStorage.setItem('fndr-support-interest', JSON.stringify({ type: 'offer', amount: Math.round(amount * 100) / 100, currency: 'EUR', selectedAt: Date.now() })); } catch {}
        toast(`Your €${(Math.round(amount * 100) / 100).toFixed(2)} offer was saved on this device. No payment was made.`);
        return;
      }
      const plans = { monthly: '€5.99 per month', yearly: '€59 per year' };
      try { localStorage.setItem('fndr-support-interest', JSON.stringify({ type: choice, selectedAt: Date.now() })); } catch {}
      toast(`${plans[choice]} selected. Payment checkout is not connected; no payment was taken.`);
      return;
    }
    if (event.target.closest('.user-button')) toast('Personal workspace · your searches and saved finds stay in this browser.');
  });
})();
