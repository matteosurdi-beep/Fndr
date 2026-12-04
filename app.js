const STORAGE_KEY = 'fndr-profiles-v1';
const SAVED_KEY = 'fndr-saved-v1';
const defaultProfiles = [
  { id: 'home', name: 'A slower life, somewhere', query: 'A small home with a garden, close to nature and within reach of a creative community. A slower pace matters more than square footage.', location: 'Northern Italy', frequency: 'Weekly', createdAt: Date.now() - 86400000 * 12, active: true, icon: '⌂' },
  { id: 'work', name: 'Work that feels like me', query: 'Remote product design roles at thoughtful, early-stage companies. Kind teams, meaningful problems, and room to grow.', location: 'Remote · Europe', frequency: 'Daily', createdAt: Date.now() - 86400000 * 7, active: true, icon: '✳' },
  { id: 'grants', name: 'Fuel for a new idea', query: 'Grants and fellowships for independent creative projects and community-led ideas. Preferably with a clear, fair application process.', location: 'Italy & EU', frequency: 'Weekly', createdAt: Date.now() - 86400000 * 3, active: true, icon: '◇' }
];
const discoveries = [
  { id:'d1', source:'IDEALISTA', tag:'A PLACE TO CALL HOME', title:'A little stone house among the olive trees', description:'Quiet village life, a patch of land, and the mountains just beyond.', meta:'Puglia, Italy · €148k', match:96, art:'home', emoji:'🏡', profile:'home', time:'2h ago' },
  { id:'d2', source:'WELLFOUND', tag:'WORK THAT FEELS LIKE ME', title:'Product designer, building for a better internet', description:'A small, kind team making the web a more human place.', meta:'Remote · Europe', match:92, art:'work', emoji:'🪴', profile:'work', time:'5h ago' },
  { id:'d3', source:'EUROPA CREATIVA', tag:'FUEL FOR A NEW IDEA', title:'Culture Moves Europe — individual mobility', description:'Support for artists and cultural professionals to explore new ground.', meta:'Applications open · EU', match:89, art:'grant', emoji:'✳', profile:'grants', time:'Yesterday' },
  { id:'d4', source:'WORKAWAY', tag:'A PLACE TO CALL HOME', title:'A creative community tucked into the hills', description:'Shared meals, meaningful work, and a slower rhythm in Umbria.', meta:'Umbria, Italy · From €420/mo', match:87, art:'travel', emoji:'🌿', profile:'home', time:'Yesterday' }
];
let profiles = loadProfiles();
let saved = loadSaved();
let currentView = 'home';
let activeProfile = null;
let editingProfileId = null;
let toastTimer;

function loadProfiles() {
  try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(data) ? data : structuredClone(defaultProfiles); }
  catch { return structuredClone(defaultProfiles); }
}
function loadSaved() {
  try { const data = JSON.parse(localStorage.getItem(SAVED_KEY)); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    return true;
  } catch { showToast('Could not save on this device. Check your browser storage settings.'); return false; }
}
function escapeHTML(value='') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function formatDate() {
  return new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
}
function getVisibleDiscoveries() {
  if (currentView === 'saved') return discoveries.filter(item => saved.includes(item.id));
  if (activeProfile) return discoveries.filter(item => item.profile === activeProfile);
  return discoveries;
}
function render() {
  const visible = getVisibleDiscoveries();
  const grid = document.getElementById('results-grid');
  document.getElementById('result-total').textContent = String(visible.length).padStart(2, '0');
  document.getElementById('new-count').textContent = discoveries.length;
  const sectionEyebrow = document.querySelector('.section-heading:not(.search-heading) .eyebrow');
  const sectionTitle = document.querySelector('.section-heading:not(.search-heading) h2');
  if (currentView === 'saved') {
    sectionEyebrow.textContent = 'YOUR SHORTLIST';
    sectionTitle.innerHTML = `Saved for later <span class="result-total" id="result-total">${String(visible.length).padStart(2, '0')}</span>`;
  } else if (activeProfile) {
    const profile = profiles.find(p => p.id === activeProfile);
    sectionEyebrow.textContent = 'A SEARCH THAT’S YOURS';
    sectionTitle.innerHTML = `${escapeHTML(profile?.name || 'Your search')} <span class="result-total" id="result-total">${String(visible.length).padStart(2, '0')}</span>`;
  } else {
    sectionEyebrow.textContent = 'A FEW THINGS WE FOUND';
    sectionTitle.innerHTML = `On your radar <span class="result-total" id="result-total">${String(visible.length).padStart(2, '0')}</span>`;
  }
  grid.innerHTML = visible.length ? visible.map(cardMarkup).join('') : `<div class="empty-state">${currentView === 'saved' ? 'Nothing saved just yet. Tap the heart on a discovery to keep it close.' : 'No discoveries for this search yet. FNDR will keep looking.'}</div>`;
  document.getElementById('profile-nav').innerHTML = profiles.length
    ? profiles.map(p => `<button class="profile-item ${activeProfile === p.id ? 'selected' : ''}" data-profile="${escapeHTML(p.id)}"><i class="profile-dot"></i><span class="profile-name">${escapeHTML(p.name)}</span></button>`).join('')
    : '<div class="empty-state">Create your first search</div>';
  document.getElementById('searches-grid').innerHTML = profiles.length ? profiles.map(profileCardMarkup).join('') : '<div class="empty-state">Start with one thing you wish you could find.</div>';
  document.querySelectorAll('.nav-link').forEach(link => link.classList.toggle('active', link.dataset.view === currentView));
  document.getElementById('breadcrumb-title').textContent = currentView === 'saved' ? 'Saved' : activeProfile ? (profiles.find(p => p.id === activeProfile)?.name || 'Search') : currentView === 'discover' ? 'Discover' : 'Overview';
  document.querySelector('.searches-section').style.display = currentView === 'saved' ? 'none' : '';
}
function cardMarkup(item) {
  const isSaved = saved.includes(item.id);
  return `<article class="result-card"><div class="result-art art-${escapeHTML(item.art)}"><span class="result-source">${escapeHTML(item.source)}</span><span class="illustration" aria-hidden="true">${item.emoji}</span><button class="save-button ${isSaved ? 'saved' : ''}" data-save="${escapeHTML(item.id)}" aria-label="${isSaved ? 'Remove from saved' : 'Save discovery'}">${isSaved ? '♥' : '♡'}</button></div><div class="result-body"><div class="result-tag">${escapeHTML(item.tag)}</div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><div class="result-meta"><span>${escapeHTML(item.meta)}</span><span class="match">${item.match}% match</span></div></div></article>`;
}
function profileCardMarkup(profile) {
  const finds = discoveries.filter(item => item.profile === profile.id).length;
  return `<article class="search-card"><div class="search-icon">${escapeHTML(profile.icon || '⌕')}</div><div class="search-detail"><h3>${escapeHTML(profile.name)}</h3><p>${escapeHTML(profile.query)}</p><div class="search-card-foot"><span>${escapeHTML(profile.location || 'Anywhere')} · ${escapeHTML(profile.frequency)}</span><strong>${finds} finds</strong></div><div style="display:flex;gap:12px;margin-top:8px"><button class="text-link" data-edit-profile="${escapeHTML(profile.id)}" aria-label="Edit ${escapeHTML(profile.name)}">Edit search</button><button class="text-link" data-delete-profile="${escapeHTML(profile.id)}" style="color:#a46b60" aria-label="Delete ${escapeHTML(profile.name)}">Delete</button></div></div></article>`;
}
function showModal(profile=null) {
  editingProfileId = profile?.id || null;
  const form = document.getElementById('profile-form');
  form.reset();
  document.getElementById('modal-title').textContent = profile ? 'Refine your search.' : 'What are you looking for?';
  if (profile) {
    form.elements.name.value = profile.name;
    form.elements.query.value = profile.query;
    form.elements.location.value = profile.location || '';
    form.elements.frequency.value = profile.frequency || 'Weekly';
  }
  const modal = document.getElementById('modal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  setTimeout(() => document.getElementById('profile-name').focus(), 50);
}
function hideModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  editingProfileId = null;
}
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
function setView(view) {
  currentView = view;
  activeProfile = null;
  render();
  document.querySelector('.main-content').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('sidebar').classList.remove('open');
}
async function enableBrowserNotifications() {
  if (!('Notification' in window)) {
    showToast('This browser does not support notifications.');
    return;
  }
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    showToast('Notifications need a secure site connection. Open FNDR on GitHub Pages.');
    return;
  }
  let permission = Notification.permission;
  if (permission === 'default') {
    try { permission = await Notification.requestPermission(); }
    catch { showToast('Could not request notification permission in this browser.'); return; }
  }
  if (permission !== 'granted') {
    showToast(permission === 'denied' ? 'Notifications are blocked. Allow them in your browser’s site settings.' : 'Notifications were not enabled.');
    return;
  }
  try {
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification('FNDR notifications are on', {
      body: 'This is a test alert. FNDR can show alerts while you have it open; background alerts need a server connection.',
      icon: new URL('./icons/icon.svg', document.baseURI).href,
      badge: new URL('./icons/icon.svg', document.baseURI).href,
      tag: 'fndr-notification-test',
      data: { url: './#discover' }
    });
    localStorage.setItem('fndr-notifications-enabled', 'true');
    showToast('Test notification sent. Browser alerts are enabled on this device.');
  } catch (error) {
    console.error('Unable to show notification', error);
    showToast('Could not show a notification. Check your browser and device settings.');
  }
}

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn('FNDR offline support is unavailable:', error)));
}
document.getElementById('today-date').textContent = formatDate().toUpperCase();
document.getElementById('create-profile').addEventListener('click', () => showModal());
document.getElementById('add-profile-side').addEventListener('click', () => showModal());
document.getElementById('manage-searches').addEventListener('click', () => document.querySelector('.searches-section').scrollIntoView({ behavior: 'smooth', block: 'start' }));
document.getElementById('modal-close').addEventListener('click', hideModal);
document.getElementById('cancel-modal').addEventListener('click', hideModal);
document.getElementById('modal').addEventListener('click', event => { if (event.target.id === 'modal') hideModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') hideModal(); });
document.getElementById('profile-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name').trim();
  const query = data.get('query').trim();
  if (!name || !query) return;
  if (editingProfileId) {
    const profile = profiles.find(item => item.id === editingProfileId);
    if (profile) Object.assign(profile, { name, query, location: data.get('location').trim(), frequency: data.get('frequency') });
  } else {
    profiles.unshift({ id: crypto.randomUUID?.() || String(Date.now()), name, query, location: data.get('location').trim(), frequency: data.get('frequency'), createdAt: Date.now(), active: true, icon: ['⌕', '✳', '◇', '⌂'][profiles.length % 4] });
  }
  const wasEditing = Boolean(editingProfileId);
  persist();
  hideModal();
  render();
  showToast(wasEditing ? 'Your search has been updated.' : 'Your new search is ready. We’ll keep looking.');
});
document.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) {
    const id = saveButton.dataset.save;
    saved = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    persist(); render(); showToast(saved.includes(id) ? 'Saved for later.' : 'Removed from your saved list.'); return;
  }
  const editButton = event.target.closest('[data-edit-profile]');
  if (editButton) { const profile = profiles.find(item => item.id === editButton.dataset.editProfile); if (profile) showModal(profile); return; }
  const deleteButton = event.target.closest('[data-delete-profile]');
  if (deleteButton) {
    const profile = profiles.find(item => item.id === deleteButton.dataset.deleteProfile);
    if (!profile || !window.confirm(`Delete “${profile.name}”? This only removes the saved search from this browser.`)) return;
    profiles = profiles.filter(item => item.id !== profile.id);
    if (activeProfile === profile.id) activeProfile = null;
    persist(); render(); showToast('Search deleted from this browser.'); return;
  }
  const profileButton = event.target.closest('[data-profile]');
  if (profileButton) { const profile = profiles.find(item => item.id === profileButton.dataset.profile); if (profile) { activeProfile = profile.id; currentView = 'discover'; render(); } return; }
  const nav = event.target.closest('[data-view]');
  if (nav) { event.preventDefault(); setView(nav.dataset.view); return; }
  const go = event.target.closest('[data-go]');
  if (go) setView(go.dataset.go);
});
document.getElementById('menu-button').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.querySelector('.notification-button').addEventListener('click', enableBrowserNotifications);
render();
