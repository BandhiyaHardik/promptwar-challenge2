/**
 * Election Guide AI — Chat Component
 * A premium conversational experience with AI-driven insights.
 */
import { t, getLang, onLangChange } from '../utils/i18n.js';
import { validateChatInput } from '../utils/validators.js';
import { sanitizeHTML } from '../utils/sanitize.js';
import { getAIResponse } from '../services/ai-engine.js';

let chatMessages = [];
let isTyping = false;

/** Render the chat section */
export function renderChat(container) {
  container.innerHTML = `
    <div class="chat-container">
      <div class="chat-messages" id="chat-messages"></div>
      
      <div class="chat-footer">
        <div class="chat-suggestions" id="chat-suggestions"></div>
        <div class="chat-input-row">
          <div class="chat-input-container">
            <input type="text" id="chat-input" placeholder="Ask anything about the Indian election process..." maxlength="500" autocomplete="off">
            <button class="chat-send-btn" id="chat-send">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>
        <p class="chat-disclaimer">Information is educational and strictly neutral. Verify important dates on the official ECI website.</p>
      </div>
    </div>
  `;

  if (chatMessages.length === 0) showWelcome();
  else renderMessages();

  renderSuggestions(t('chat.suggestions'));

  document.getElementById('chat-send')?.addEventListener('click', handleSend);
  document.getElementById('chat-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  });
}

/** Show a premium welcome screen with guided actions */
function showWelcome() {
  const el = document.getElementById('chat-messages');
  if (!el) return;
  el.innerHTML = `
    <div class="welcome-view">
      <div class="welcome-header animate-fade-in-up">
        <div class="welcome-icon-box">🗳️</div>
        <h1>${t('chat.welcome')}</h1>
        <p>${t('chat.welcomeMsg')}</p>
      </div>
      
      <div class="welcome-grid">
        <div class="welcome-card-item" data-query="How do I vote?">
          <div class="wc-icon">🗳️</div>
          <div class="wc-content">
            <h3>How to Vote</h3>
            <p>Step-by-step guide for election day.</p>
          </div>
        </div>
        <div class="welcome-card-item" data-query="What is NOTA?">
          <div class="wc-icon">🚫</div>
          <div class="wc-content">
            <h3>About NOTA</h3>
            <p>None of the Above option explained.</p>
          </div>
        </div>
        <div class="welcome-card-item" data-query="What documents do I need?">
          <div class="wc-icon">📄</div>
          <div class="wc-content">
            <h3>Required Documents</h3>
            <p>ID proofs you can carry to the booth.</p>
          </div>
        </div>
        <div class="welcome-card-item" data-query="What is EVM?">
          <div class="wc-icon">📱</div>
          <div class="wc-content">
            <h3>EVM & VVPAT</h3>
            <p>Understanding the voting machines.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  el.querySelectorAll('.welcome-card-item').forEach(card => {
    card.addEventListener('click', () => {
      const input = document.getElementById('chat-input');
      if (input) { input.value = card.dataset.query; handleSend(); }
    });
  });
}

function handleSend() {
  const input = document.getElementById('chat-input');
  if (!input || isTyping) return;
  const raw = input.value;
  const validation = validateChatInput(raw);
  if (!validation.valid) return;

  const userText = sanitizeHTML(raw.trim());
  input.value = '';

  chatMessages.push({ role: 'user', text: userText });
  renderMessages();
  scrollToBottom();

  isTyping = true;
  showTyping();

  setTimeout(() => {
    isTyping = false;
    const response = getAIResponse(raw.trim());
    chatMessages.push({ role: 'bot', html: response.html });
    renderMessages();
    renderSuggestions(response.followUps);
    scrollToBottom();
  }, 700 + Math.random() * 500);
}

function renderMessages() {
  const el = document.getElementById('chat-messages');
  if (!el) return;
  el.innerHTML = chatMessages.map(msg => {
    if (msg.role === 'user') {
      return `<div class="message-row user"><div class="bubble">${msg.text}</div></div>`;
    } else {
      return `
        <div class="message-row bot">
          <div class="bot-avatar-circle">AI</div>
          <div class="bubble">${msg.html}</div>
        </div>
      `;
    }
  }).join('');
}

function showTyping() {
  const el = document.getElementById('chat-messages');
  if (!el) return;
  el.insertAdjacentHTML('beforeend', `
    <div class="message-row bot" id="typing-indicator">
      <div class="bot-avatar-circle">AI</div>
      <div class="bubble typing-bubble"><span></span><span></span><span></span></div>
    </div>
  `);
  scrollToBottom();
}

function renderSuggestions(suggestions) {
  const el = document.getElementById('chat-suggestions');
  if (!el || !suggestions) return;
  el.innerHTML = suggestions.map(s => `<button class="chip">${s}</button>`).join('');
  el.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const input = document.getElementById('chat-input');
      if (input) { input.value = chip.textContent; handleSend(); }
    });
  });
}

function scrollToBottom() {
  const el = document.getElementById('chat-messages');
  if (el) el.scrollTop = el.scrollHeight;
}

onLangChange(() => {
  const container = document.getElementById('section-chat');
  if (container?.classList.contains('active')) renderChat(container);
});

export default { renderChat };
