/**
 * Election Guide AI — Navbar Component
 * Sidebar navigation, user profile, and language toggle.
 */
import { t, getLang, setLang, onLangChange } from '../utils/i18n.js';
import { signOut, onAuthChange, getUserInfo, isSignedIn, isGuest } from '../services/auth.js';

const NAV_ITEMS = [
  { id: 'chat', icon: '💬', section: 'explore' },
  { id: 'timeline', icon: '📅', section: 'explore' },
  { id: 'quiz', icon: '🧠', section: 'tools' },
  { id: 'checklist', icon: '📋', section: 'tools' },
  { id: 'reminders', icon: '🔔', section: 'tools' }
];

export function renderNavbar(onNavigate) {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  sidebar.innerHTML = `
    <div class="sidebar-header">
      <div class="sidebar-logo">🗳️</div>
      <div class="sidebar-brand">
        <h1>${t('appName')}</h1>
        <span>${t('appTagline')}</span>
      </div>
    </div>
    <nav class="sidebar-nav" aria-label="Main navigation">
      ${renderNavSections()}
    </nav>
    <div class="sidebar-footer">
      ${renderUserSection()}
      <div class="lang-toggle ${getLang() === 'hi' ? 'active' : ''}" id="lang-toggle" role="button" tabindex="0" aria-label="Toggle language">
        <span class="nav-icon">🌐</span>
        <span class="lang-toggle-label">${t('common.langLabel')}: <strong>${t('common.language')}</strong></span>
        <div class="lang-toggle-switch"></div>
      </div>
    </div>
  `;

  // Nav click handlers
  sidebar.querySelectorAll('.nav-item[data-nav]').forEach(item => {
    item.addEventListener('click', () => {
      const id = item.dataset.nav;
      setActiveNav(id);
      onNavigate(id);
      closeMobileSidebar();
    });
  });

  // Language toggle
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    setLang(getLang() === 'en' ? 'hi' : 'en');
  });

  // Sign out
  document.getElementById('sign-out-btn')?.addEventListener('click', signOut);
}

function renderNavSections() {
  const sections = {};
  NAV_ITEMS.forEach(item => {
    if (!sections[item.section]) sections[item.section] = [];
    sections[item.section].push(item);
  });

  return Object.entries(sections).map(([section, items]) => `
    <div class="nav-section-label">${t(`navLabels.${section}`)}</div>
    ${items.map(item => `
      <div class="nav-item ${item.id === 'chat' ? 'active' : ''}" data-nav="${item.id}" role="button" tabindex="0">
        <span class="nav-icon">${item.icon}</span>
        <span>${t(`nav.${item.id}`)}</span>
      </div>
    `).join('')}
  `).join('');
}

function renderUserSection() {
  const user = getUserInfo();
  if (isSignedIn() && !isGuest()) {
    return `
      <div class="user-profile">
        <div class="user-avatar">${user.initials || user.name.charAt(0)}</div>
        <div class="user-info">
          <div class="user-name">${user.name}</div>
          <div class="user-email">${user.email}</div>
        </div>
      </div>
      <button class="nav-item sign-out-item" id="sign-out-btn" style="width:100%;margin-top:4px;">
        <span class="nav-icon">🚪</span><span>${t('common.signOut')}</span>
      </button>
    `;
  }
  return `
    <div class="user-profile">
      <div class="user-avatar">👤</div>
      <div class="user-info">
        <div class="user-name">${t('common.guest')}</div>
        <div class="user-email">Sign in to save progress</div>
      </div>
    </div>
  `;
}

export function setActiveNav(id) {
  document.querySelectorAll('.nav-item[data-nav]').forEach(item => {
    item.classList.toggle('active', item.dataset.nav === id);
  });
}

function closeMobileSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-overlay')?.classList.remove('visible');
}

export function setupMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay?.classList.toggle('visible');
    });
    overlay?.addEventListener('click', closeMobileSidebar);
  }
}

onLangChange(() => {
  const currentNav = document.querySelector('.nav-item.active[data-nav]')?.dataset?.nav || 'chat';
  const onNav = window.__navCallback || (() => {});
  renderNavbar(onNav);
  setActiveNav(currentNav);
});

export default { renderNavbar, setActiveNav, setupMobileMenu };
