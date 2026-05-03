/**
 * Election Guide AI — Reminders Component
 * Important election dates with visual countdowns.
 */
import { t } from '../utils/i18n.js';

const MOCK_REMINDERS = [
  { id: 'roll_out', date: '2026-04-28', icon: '📋', status: 'past' },
  { id: 'reg_deadline', date: '2026-05-15', icon: '📝', status: 'upcoming' },
  { id: 'nomination_start', date: '2026-05-28', icon: '📁', status: 'upcoming' },
  { id: 'campaign_start', date: '2026-06-07', icon: '📢', status: 'upcoming' },
  { id: 'voting_day', date: '2026-06-22', icon: '🗳️', status: 'upcoming' }
];

export function renderReminders(container) {
  container.innerHTML = `
    <div class="section-header-box animate-fade-in-up">
      <div class="badge">Stay Informed</div>
      <h1 class="text-gradient">${t('reminders.title')}</h1>
      <p>${t('reminders.subtitle')}</p>
    </div>

    <div class="reminders-grid-v2">
      ${MOCK_REMINDERS.map((rem, index) => {
        const date = new Date(rem.date);
        const today = new Date('2026-05-03'); // Mock today for demo
        const diffDays = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
        const isPast = diffDays < 0;
        
        return `
          <div class="reminder-card-v2 ${isPast ? 'past' : ''} animate-fade-in-up" style="animation-delay: ${index * 100}ms">
            <div class="rc-top">
              <span class="rc-icon">${rem.icon}</span>
              <span class="rc-status-badge ${isPast ? 'expired' : 'active'}">
                ${isPast ? 'Passed' : `${diffDays} days left`}
              </span>
            </div>
            <div class="rc-body">
              <span class="rc-date">${date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <h3>${t(`reminders.items.${rem.id}.title`)}</h3>
              <p>${t(`reminders.items.${rem.id}.desc`)}</p>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}
