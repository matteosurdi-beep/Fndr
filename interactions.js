(() => {
  const toast = (message) => {
    const node = document.getElementById('toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(window.fndrToastTimer);
    window.fndrToastTimer = setTimeout(() => node.classList.remove('show'), 3600);
  };

  const form = document.getElementById('quick-search');
  const input = document.getElementById('discovery-search');
  const clear = document.getElementById('clear-search');
  const grid = document.getElementById('results-grid');
  const resultCount = document.getElementById('result-total');
  const resultHeading = document.querySelector('.section-heading:not(.search-heading) h2');
  const resultEyebrow = document.querySelector('.section-heading:not(.search-heading) .eyebrow');
  const allCards = () => [...document.querySelectorAll('#results-grid .result-card')];
  const initialHeading = 'On your radar';
  const initialEyebrow = 'A FEW THINGS WE FOUND';

  function filterDiscoveries(query = '') {
    const normalized = query.trim().toLocaleLowerCase();
    let shown = 0;
    allCards().forEach(card => {
      const matches = !normalized || card.textContent.toLocaleLowerCase().includes(normalized);
      card.hidden = !matches;
      if (matches) shown++;
    });
    if (resultCount) resultCount.textContent = String(shown).padStart(2, '0');
    if (resultHeading) resultHeading.firstChild.textContent = normalized ? `Search results ` : `${initialHeading} `;
    if (resultEyebrow) resultEyebrow.textContent = normalized ? `MATCHING FINDS FOR “${query.trim().slice(0, 40)}”` : initialEyebrow;
    if (clear) clear.hidden = !normalized;
    if (normalized && shown === 0) toast('No sample finds match that search. Try another word.');
  }

  if (form && input && grid) {
    const datalist = document.getElementById('discovery-suggestions');
    const titles = allCards().map(card => card.querySelector('h3')?.textContent.trim()).filter(Boolean);
    if (datalist) datalist.innerHTML = titles.map(title => `<option value="${title.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}"></option>`).join('');
    form.addEventListener('submit', event => { event.preventDefault(); filterDiscoveries(input.value); grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    input.addEventListener('search', () => filterDiscoveries(input.value));
    input.addEventListener('keydown', event => { if (event.key === 'Escape') { input.value = ''; filterDiscoveries(); } });
    clear?.addEventListener('click', () => { input.value = ''; filterDiscoveries(); input.focus(); });
    document.addEventListener('click', event => {
      const reset = event.target.closest('[data-view="home"], [data-view="discover"], [data-view="saved"]');
      if (reset) { input.value = ''; filterDiscoveries(); }
    });
  }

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
        sidebar.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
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
