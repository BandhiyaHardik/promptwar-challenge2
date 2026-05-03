/**
 * Election Guide AI — Firebase Configuration
 * Initialize Firebase services. Replace placeholder values with your Firebase project config.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://console.firebase.google.com
 * 2. Create a new project (or select existing)
 * 3. Go to Project Settings > General > Your apps > Web app
 * 4. Copy the firebaseConfig object and replace the values below
 * 5. Enable Authentication > Google Sign-In in the Firebase Console
 * 6. Create a Firestore database in the Firebase Console
 */

// Firebase SDK loaded via CDN in index.html — access via global firebase object
// This pattern keeps the app simple (no bundler) while remaining secure
// (Firebase client config is safe to expose — security is enforced by Firestore rules)

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

/** Check if Firebase is configured (not placeholder values) */
export function isFirebaseConfigured() {
  return firebaseConfig.apiKey !== "YOUR_API_KEY";
}

/** Initialize Firebase — returns { app, auth, db } or null if not configured */
export function initFirebase() {
  if (!isFirebaseConfigured()) {
    console.warn('[Election Guide AI] Firebase is not configured. Running in offline mode.');
    console.warn('To enable Firebase, update src/js/firebase-config.js with your project config.');
    return null;
  }

  try {
    // Use the global firebase object loaded via CDN
    if (typeof firebase === 'undefined') {
      console.warn('[Election Guide AI] Firebase SDK not loaded. Ensure CDN scripts are in index.html.');
      return null;
    }

    const app = firebase.initializeApp(firebaseConfig);
    const auth = firebase.auth();
    const db = firebase.firestore();

    console.log('[Election Guide AI] Firebase initialized successfully.');
    return { app, auth, db };
  } catch (error) {
    console.error('[Election Guide AI] Firebase initialization failed:', error);
    return null;
  }
}

export default { initFirebase, isFirebaseConfigured };
