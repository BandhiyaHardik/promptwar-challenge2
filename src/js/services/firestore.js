/**
 * Election Guide AI — Storage Service
 * Persists quiz and checklist progress using localStorage.
 */

import { getCurrentUser } from './auth.js';

function getKey(prefix) {
  const user = getCurrentUser();
  const uid = user?.uid || 'guest';
  return `ega_${uid}_${prefix}`;
}

/** Save quiz progress */
export async function saveQuizProgress(userId, quizId, data) {
  try { localStorage.setItem(getKey(`quiz_${quizId}`), JSON.stringify(data)); } catch { /* ignore */ }
}

/** Get quiz progress */
export async function getQuizProgress(userId, quizId) {
  try {
    const d = localStorage.getItem(getKey(`quiz_${quizId}`));
    return d ? JSON.parse(d) : null;
  } catch { return null; }
}

/** Save checklist progress */
export async function saveChecklistProgress(userId, checklistId, items) {
  try { localStorage.setItem(getKey(`checklist_${checklistId}`), JSON.stringify(items)); } catch { /* ignore */ }
}

/** Get checklist progress */
export async function getChecklistProgress(userId, checklistId) {
  try {
    const d = localStorage.getItem(getKey(`checklist_${checklistId}`));
    return d ? JSON.parse(d) : null;
  } catch { return null; }
}

/** Save user preferences */
export async function saveUserPrefs(userId, prefs) {
  try { localStorage.setItem(getKey('prefs'), JSON.stringify(prefs)); } catch { /* ignore */ }
}

// Keep the init function signature for compatibility
export function initFirestore() {}

export default { initFirestore, saveQuizProgress, getQuizProgress, saveChecklistProgress, getChecklistProgress, saveUserPrefs };
