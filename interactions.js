(() => {
  const toast = (message) => {
    const node = document.getElementById('toast');
    if (!node) return;
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(window.fndrToastTimer);
    window.fndrToastTimer = setTimeout(() => node.classList.remove('show'), 3600);
  };

  document.addEventListener('click', (event) => {
    const support = event.target.closest('[data-support]');
    if (support) {
      const choice = support.dataset.support;
      if (choice === 'offer') {
        const amount = window.prompt('Enter an amount you would like to offer (€). This prototype will not collect payment.');
        if (amount === null) return;
        const parsed = Number(amount.replace(',', '.'));
        if (!Number.isFinite(parsed) || parsed <= 0) {
          toast('Enter a valid amount greater than €0. No payment was made.');
          return;
        }
        try { localStorage.setItem('fndr-support-interest', JSON.stringify({ type: 'offer', amount: Math.round(parsed * 100) / 100, currency: 'EUR', selectedAt: Date.now() })); } catch {}
        toast(`€${(Math.round(parsed * 100) / 100).toFixed(2)} offer noted on this device. No payment was made.`);
        return;
      }
      const plans = { monthly: '€5.99 per month', yearly: '€59 per year' };
      try { localStorage.setItem('fndr-support-interest', JSON.stringify({ type: choice, selectedAt: Date.now() })); } catch {}
      toast(`${plans[choice]} selected. Checkout is not connected; no payment was made.`);
      return;
    }

    if (event.target.closest('.user-button')) {
      toast('Personal workspace · your searches and saved finds stay in this browser.');
    }
  });
})();
