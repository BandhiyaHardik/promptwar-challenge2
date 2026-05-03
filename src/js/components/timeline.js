/**
 * Election Guide AI — Timeline Component
 * A visual, interactive electoral journey.
 */
import { t } from '../utils/i18n.js';

const TIMELINE_DATA = [
  { id: 'registration', icon: '📝', color: 'var(--color-saffron)' },
  { id: 'nomination', icon: '📁', color: 'var(--color-saffron-light)' },
  { id: 'campaign', icon: '📢', color: 'var(--color-brand)' },
  { id: 'voting', icon: '🗳️', color: 'var(--color-brand-light)' },
  { id: 'results', icon: '🏆', color: 'var(--color-green)' }
];

export function renderTimeline(container) {
  container.innerHTML = `
    <div class="section-header-box animate-fade-in-up">
      <div class="badge">Electoral Journey</div>
      <h1 class="text-gradient">${t('timeline.title')}</h1>
      <p>${t('timeline.subtitle')}</p>
    </div>
    
    <div class="timeline-v2">
      ${TIMELINE_DATA.map((step, index) => `
        <div class="timeline-v2-item animate-fade-in-up" style="animation-delay: ${index * 100}ms">
          <div class="timeline-v2-marker" style="background: ${step.color}">
            <span class="marker-icon">${step.icon}</span>
          </div>
          <div class="timeline-v2-content glass">
            <div class="content-header">
              <span class="step-num">Step 0${index + 1}</span>
              <h3>${t(`timeline.steps.${step.id}.title`)}</h3>
            </div>
            <p>${t(`timeline.steps.${step.id}.desc`)}</p>
            <div class="content-details">
              <ul>
                ${t(`timeline.steps.${step.id}.details`).map(detail => `<li>${detail}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
