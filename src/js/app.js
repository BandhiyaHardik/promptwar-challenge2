/**
 * Election Guide AI — Main Application
 * Bootstraps auth, routing, and component rendering.
 */
import { initAuth, signUp, signIn, continueAsGuest, signOut, onAuthChange, isSignedIn, getUserInfo } from './services/auth.js';
import { initLang, t, onLangChange } from './utils/i18n.js';
import { renderNavbar, setActiveNav, setupMobileMenu } from './components/navbar.js';
import { renderChat } from './components/chat.js';
import { renderQuiz } from './components/quiz.js';
import { renderChecklist } from './components/checklist.js';
import { renderTimeline } from './components/timeline.js';
import { renderReminders } from './components/reminders.js';

let currentSection = 'chat';

/** Initialize the entire application */
function initApp() {
  initLang();
  initAuth();

  onAuthChange(user => {
    if (user) {
      showMainApp();
    } else {
      showAuthScreen();
    }
  });

  // Check initial state
  if (isSignedIn()) {
    showMainApp();
  } else {
    showAuthScreen();
  }
}

/** Show the professional authentication screen with hero and form */
function showAuthScreen() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="app-bg"></div>
    <div class="auth-screen animate-fade-in-up">
      <div class="auth-hero">
        <div class="badge">Election Guide AI v1.0</div>
        <h1 class="hero-title">Empowering <span class="text-gradient">Voters</span> through Intelligence.</h1>
        <p class="hero-desc">The ultimate interactive guide to understanding India's democratic process. AI-driven insights, step-by-step timelines, and educational modules.</p>
        
        <div class="hero-features">
          <div class="feature-item">
            <div class="feature-icon">💬</div>
            <div class="feature-text">
              <h4>Conversational AI</h4>
              <p>Get instant, unbiased answers to any election-related question.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">📊</div>
            <div class="feature-text">
              <h4>Interactive Timeline</h4>
              <p>Visualize the entire electoral journey from registration to results.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🧠</div>
            <div class="feature-text">
              <h4>Knowledge Testing</h4>
              <p>Challenge yourself with curated quizzes and track your progress.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🛡️</div>
            <div class="feature-text">
              <h4>Privacy First</h4>
              <p>Simple, secure authentication without compromising your data.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="auth-form-container">
        <div class="auth-form-inner">
          <div class="sidebar-header" style="padding: 0 0 32px 0;">
            <div class="logo-icon">🗳️</div>
            <div class="sidebar-brand">
              <h1>Election Guide AI</h1>
            </div>
          </div>

          <div class="auth-tabs">
            <div class="auth-tab active" data-tab="login">Sign In</div>
            <div class="auth-tab" data-tab="signup">Register</div>
          </div>

          <!-- Login Form -->
          <form class="auth-form" id="login-form">
            <div class="form-field">
              <label for="login-email">Email Address</label>
              <input type="email" id="login-email" placeholder="john@example.com" required>
            </div>
            <div class="form-field">
              <label for="login-password">Password</label>
              <input type="password" id="login-password" placeholder="••••••••" required>
            </div>
            <div class="auth-error" id="login-error"></div>
            <button type="submit" class="btn btn-primary">Sign In to Dashboard</button>
          </form>

          <!-- Signup Form -->
          <form class="auth-form" id="signup-form" style="display:none;">
            <div class="form-field">
              <label for="signup-name">Full Name</label>
              <input type="text" id="signup-name" placeholder="John Doe" required>
            </div>
            <div class="form-field">
              <label for="signup-email">Email Address</label>
              <input type="email" id="signup-email" placeholder="john@example.com" required>
            </div>
            <div class="form-field">
              <label for="signup-password">Password</label>
              <input type="password" id="signup-password" placeholder="••••••••" required minlength="6">
            </div>
            <div class="auth-error" id="signup-error"></div>
            <button type="submit" class="btn btn-primary">Create Free Account</button>
          </form>

          <div class="auth-divider">or explore</div>
          <button class="btn btn-secondary" id="guest-continue" style="width: 100%;">
            Continue as Guest 👤
          </button>
        </div>
      </div>
    </div>
  `;

  // Tab logic
  const tabs = app.querySelectorAll('.auth-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const isLogin = tab.dataset.tab === 'login';
      document.getElementById('login-form').style.display = isLogin ? 'flex' : 'none';
      document.getElementById('signup-form').style.display = isLogin ? 'none' : 'flex';
      document.querySelectorAll('.auth-error').forEach(e => e.textContent = '');
    });
  });

  // Auth actions
  document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerHTML = '<div class="spinner"></div> Signing in...';
    btn.disabled = true;
    
    setTimeout(() => {
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      const result = signIn(email, password);
      if (!result.success) {
        document.getElementById('login-error').textContent = result.error;
        btn.innerHTML = 'Sign In to Dashboard';
        btn.disabled = false;
      }
    }, 800);
  });

  document.getElementById('signup-form').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerHTML = '<div class="spinner"></div> Registering...';
    btn.disabled = true;

    setTimeout(() => {
      const name = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const result = signUp(name, email, password);
      if (!result.success) {
        document.getElementById('signup-error').textContent = result.error;
        btn.innerHTML = 'Create Free Account';
        btn.disabled = false;
      }
    }, 800);
  });

  document.getElementById('guest-continue').addEventListener('click', continueAsGuest);
}

/** Show the main application dashboard */
function showMainApp() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="app-bg"></div>
    <button class="mobile-menu-toggle" id="mobile-menu-toggle" aria-label="Toggle menu">☰</button>
    <div class="sidebar-overlay" id="sidebar-overlay"></div>
    <aside class="sidebar" id="sidebar"></aside>
    <main class="main-content" id="main-content">
      <div class="section-panel active" id="section-chat"></div>
      <div class="section-panel" id="section-timeline"></div>
      <div class="section-panel" id="section-quiz"></div>
      <div class="section-panel" id="section-checklist"></div>
      <div class="section-panel" id="section-reminders"></div>
    </main>
  `;

  window.__navCallback = navigateTo;
  renderNavbar(navigateTo);
  setupMobileMenu();
  navigateTo('chat');
}

/** Navigate to a dashboard section */
function navigateTo(sectionId) {
  currentSection = sectionId;
  setActiveNav(sectionId);

  document.querySelectorAll('.section-panel').forEach(panel => {
    panel.classList.toggle('active', panel.id === `section-${sectionId}`);
  });

  const container = document.getElementById(`section-${sectionId}`);
  if (!container) return;

  // Render components
  switch (sectionId) {
    case 'chat': renderChat(container); break;
    case 'timeline': renderTimeline(container); break;
    case 'quiz': renderQuiz(container); break;
    case 'checklist': renderChecklist(container); break;
    case 'reminders': renderReminders(container); break;
  }
}

document.addEventListener('DOMContentLoaded', initApp);
