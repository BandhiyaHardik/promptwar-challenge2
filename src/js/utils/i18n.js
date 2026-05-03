/**
 * Election Guide AI — Internationalization Engine
 * Manages language switching between English and Hindi.
 */
import { translations } from '../../data/translations.js';

let currentLang = 'en';
const listeners = [];

/** Get the current language code */
export function getLang() { return currentLang; }

/** Set the language and notify listeners */
export function setLang(lang) {
  if (lang !== 'en' && lang !== 'hi') return;
  currentLang = lang;
  document.body.classList.toggle('lang-hi', lang === 'hi');
  localStorage.setItem('election-guide-lang', lang);
  listeners.forEach(fn => fn(lang));
}

/** Initialize language from localStorage */
export function initLang() {
  const saved = localStorage.getItem('election-guide-lang');
  if (saved === 'hi' || saved === 'en') setLang(saved);
}

/** Get a translated string by dot-notation key (e.g., 'chat.title') */
export function t(key) {
  const keys = key.split('.');
  let result = translations[currentLang];
  for (const k of keys) {
    if (result && typeof result === 'object' && k in result) {
      result = result[k];
    } else {
      // Fallback to English
      let fallback = translations['en'];
      for (const fk of keys) { fallback = fallback?.[fk]; }
      return fallback || key;
    }
  }
  return result || key;
}

/** Subscribe to language changes */
export function onLangChange(fn) { listeners.push(fn); }

export default { getLang, setLang, initLang, t, onLangChange };
