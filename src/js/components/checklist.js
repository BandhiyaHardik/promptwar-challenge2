/**
 * Election Guide AI — Checklist Component
 * A functional voter preparation tracker.
 */
import { t } from '../utils/i18n.js';
import { getChecklistProgress, saveChecklistProgress } from '../services/firestore.js';

const CHECKLIST_ITEMS = ['reg', 'docs', 'booth', 'vote'];

export async function renderChecklist(container) {
  const userId = 'local-user'; // Simple for demo
  const savedProgress = await getChecklistProgress(userId, 'voter-checklist') || [];
  
  container.innerHTML = `
    <div class="section-header-box animate-fade-in-up">
      <div class="badge">Preparation Tracker</div>
      <h1 class="text-gradient">${t('checklist.title')}</h1>
      <p>${t('checklist.subtitle')}</p>
    </div>

    <div class="checklist-v2-container animate-fade-in-up">
      <div class="checklist-v2-progress glass">
        <div class="progress-info">
          <span class="progress-label">Your Progress</span>
          <span class="progress-percent" id="checklist-percent">0%</span>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" id="checklist-bar"></div>
        </div>
      </div>

      <div class="checklist-v2-list">
        ${CHECKLIST_ITEMS.map(id => {
          const isChecked = savedProgress.includes(id);
          return `
            <div class="checklist-v2-item glass ${isChecked ? 'checked' : ''}" data-id="${id}">
              <div class="check-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <div class="item-text">
                <h3>${t(`checklist.items.${id}.title`)}</h3>
                <p>${t(`checklist.items.${id}.desc`)}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  updateProgress(savedProgress.length);

  // Event Listeners
  container.querySelectorAll('.checklist-v2-item').forEach(item => {
    item.addEventListener('click', async () => {
      item.classList.toggle('checked');
      const currentChecked = Array.from(container.querySelectorAll('.checklist-v2-item.checked')).map(el => el.dataset.id);
      updateProgress(currentChecked.length);
      await saveChecklistProgress(userId, 'voter-checklist', currentChecked);
    });
  });
}

function updateProgress(count) {
  const percent = Math.round((count / CHECKLIST_ITEMS.length) * 100);
  const bar = document.getElementById('checklist-bar');
  const text = document.getElementById('checklist-percent');
  if (bar) bar.style.width = `${percent}%`;
  if (text) text.textContent = `${percent}%`;
}
