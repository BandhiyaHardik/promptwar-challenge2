/**
 * Election Guide AI — Simple Auth Service
 * Email/password authentication using localStorage.
 * No Firebase dependency — fully offline prototype auth.
 */

let currentUser = null;
const authListeners = [];
const USERS_KEY = 'ega_users';
const SESSION_KEY = 'ega_session';

/** Get all registered users from localStorage */
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '{}');
  } catch { return {}; }
}

/** Save users map to localStorage */
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/** Notify all listeners of auth state change */
function notifyListeners() {
  authListeners.forEach(fn => fn(currentUser));
}

/** Initialize — restore session if exists */
export function initAuth() {
  const session = localStorage.getItem(SESSION_KEY);
  if (session) {
    try {
      currentUser = JSON.parse(session);
      notifyListeners();
    } catch { currentUser = null; }
  }
}

/**
 * Sign up a new user.
 * @param {string} name - Display name
 * @param {string} email - Email address
 * @param {string} password - Password (min 6 chars)
 * @returns {{ success: boolean, error?: string }}
 */
export function signUp(name, email, password) {
  const trimEmail = email.trim().toLowerCase();
  const trimName = name.trim();

  if (!trimName || trimName.length < 2) return { success: false, error: 'Name must be at least 2 characters.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimEmail)) return { success: false, error: 'Please enter a valid email address.' };
  if (password.length < 6) return { success: false, error: 'Password must be at least 6 characters.' };

  const users = getUsers();
  if (users[trimEmail]) return { success: false, error: 'An account with this email already exists.' };

  // Create user
  const user = {
    uid: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
    name: trimName,
    email: trimEmail,
    createdAt: new Date().toISOString()
  };

  // Store hashed password (simple hash for prototype — NOT production-secure)
  users[trimEmail] = { ...user, passwordHash: simpleHash(password) };
  saveUsers(users);

  // Set session
  currentUser = { uid: user.uid, name: user.name, email: user.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  notifyListeners();

  return { success: true };
}

/**
 * Sign in with email and password.
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, error?: string }}
 */
export function signIn(email, password) {
  const trimEmail = email.trim().toLowerCase();
  if (!trimEmail || !password) return { success: false, error: 'Please fill in all fields.' };

  const users = getUsers();
  const stored = users[trimEmail];

  if (!stored) return { success: false, error: 'No account found with this email.' };
  if (stored.passwordHash !== simpleHash(password)) return { success: false, error: 'Incorrect password.' };

  // Set session
  currentUser = { uid: stored.uid, name: stored.name, email: stored.email };
  localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  notifyListeners();

  return { success: true };
}

/** Sign out the current user */
export function signOut() {
  currentUser = null;
  localStorage.removeItem(SESSION_KEY);
  notifyListeners();
}

/** Continue as guest */
export function continueAsGuest() {
  currentUser = { uid: 'guest', name: 'Guest', email: '' };
  localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  notifyListeners();
}

/** Get the current user (or null) */
export function getCurrentUser() { return currentUser; }

/** Check if user is signed in (including guest) */
export function isSignedIn() { return currentUser !== null; }

/** Check if current user is a guest */
export function isGuest() { return currentUser?.uid === 'guest'; }

/** Subscribe to auth state changes */
export function onAuthChange(callback) {
  authListeners.push(callback);
}

/** Get user display info */
export function getUserInfo() {
  if (!currentUser) return { name: 'Guest', email: '', uid: null, initials: '?' };
  return {
    name: currentUser.name || 'User',
    email: currentUser.email || '',
    uid: currentUser.uid,
    initials: getInitials(currentUser.name || 'U')
  };
}

/** Get initials from name */
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 2);
}

/** Simple string hash (prototype only — not cryptographically secure) */
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'h_' + Math.abs(hash).toString(36);
}

export default { initAuth, signUp, signIn, signOut, continueAsGuest, getCurrentUser, isSignedIn, isGuest, onAuthChange, getUserInfo };
