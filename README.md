# 🗳️ Election Guide AI

**Your Smart Voting Companion** — An interactive, India-focused election education assistant built with vanilla JS and Firebase.

## ✨ Features

- 💬 **AI Chat** — Ask questions about elections in plain language
- 📅 **Election Timeline** — Step-by-step process visualization
- 🧠 **Interactive Quiz** — Test your election knowledge (5 random questions)
- 📋 **Voter Checklist** — Track your voting preparation with saved progress
- 🔔 **Reminders** — Upcoming election dates with countdown timers
- 🌐 **Bilingual** — Full English + Hindi support
- 🔒 **Google Sign-In** — Save progress across devices via Firebase
- 👤 **Guest Mode** — Use without signing in (localStorage fallback)

## 🚀 Quick Start

### Local Development

```bash
# Start the dev server
npm run dev

# Run tests
npm test
```

Open [http://localhost:5500](http://localhost:5500) in your browser.

### Firebase Setup (Optional — for auth & cloud persistence)

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Enable **Authentication → Google Sign-In**
3. Create a **Firestore database**
4. Go to **Project Settings → Your Apps → Web App** and copy the config
5. Paste values into `src/js/firebase-config.js`
6. Deploy:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init   # Select Hosting + Firestore + Functions
   firebase deploy
   ```

## 📁 Project Structure

```
election-guide-ai/
├── index.html                  # Main entry point
├── src/
│   ├── css/                    # Design system (tokens, layout, components)
│   ├── js/
│   │   ├── app.js              # App bootstrap + SPA router
│   │   ├── firebase-config.js  # Firebase initialization
│   │   ├── services/           # Auth, Firestore, AI engine
│   │   ├── components/         # Chat, Quiz, Checklist, Timeline, Reminders
│   │   └── utils/              # Sanitizer, i18n, validators
│   └── data/                   # Election content, quiz bank, translations
├── functions/                  # Firebase Cloud Functions
├── tests/                      # Test suite (34 tests)
├── firebase.json               # Firebase config
├── firestore.rules             # Security rules
└── package.json
```

## 🗃️ Firestore Schema

```
users/{userId}/
  ├── displayName, email, photoURL, language
  ├── quizProgress/{quizId}/
  │     ├── score, total, percent, completedAt
  └── checklistProgress/{checklistId}/
        ├── items: { itemId: boolean }
        └── updatedAt
```

## 🧪 Test Results

```
Total: 34 | ✅ Passed: 34 | ❌ Failed: 0
```

Covers: Sanitizer, Validators, AI Intent Detection, Quiz Scoring, i18n.

## 🔐 Security

- **Firestore Rules** — Users can only read/write their own data
- **Input Sanitization** — All user inputs sanitized (XSS prevention)
- **No exposed API keys** — Firebase client config is safe; Gemini API proxied via Cloud Functions
- **Input Validation** — Length limits, type checking, empty input handling

## 📜 License

MIT
