/**
 * Election Guide AI — Firebase Cloud Functions
 * Server-side functions for secure API handling.
 */
const functions = require('firebase-functions');
const admin = require('firebase-admin');

admin.initializeApp();

/**
 * Sanitize and validate chat input (callable function).
 * Ensures inputs are clean before processing.
 */
exports.sanitizeInput = functions.https.onCall((data, context) => {
  // Require authentication
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be signed in.');
  }

  const { message } = data;

  // Validate input
  if (!message || typeof message !== 'string') {
    throw new functions.https.HttpsError('invalid-argument', 'Message must be a non-empty string.');
  }

  if (message.length > 500) {
    throw new functions.https.HttpsError('invalid-argument', 'Message must be 500 characters or less.');
  }

  // Strip HTML tags
  const sanitized = message.replace(/<[^>]*>/g, '').trim();

  return { sanitized, timestamp: admin.firestore.FieldValue.serverTimestamp() };
});

/**
 * Optional: Proxy for Gemini API (keeps API key server-side).
 * Uncomment and configure when ready to use Gemini.
 */
// exports.getAIResponse = functions.https.onCall(async (data, context) => {
//   if (!context.auth) {
//     throw new functions.https.HttpsError('unauthenticated', 'User must be signed in.');
//   }
//
//   const { message } = data;
//   const GEMINI_API_KEY = functions.config().gemini?.key;
//
//   if (!GEMINI_API_KEY) {
//     throw new functions.https.HttpsError('failed-precondition', 'Gemini API key not configured.');
//   }
//
//   try {
//     const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         contents: [{ parts: [{ text: `You are an election guide AI for India. Answer this question about elections in a simple, educational, and unbiased way: ${message}` }] }]
//       })
//     });
//     const result = await response.json();
//     return { response: result.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not process that.' };
//   } catch (error) {
//     throw new functions.https.HttpsError('internal', 'Failed to get AI response.');
//   }
// });
