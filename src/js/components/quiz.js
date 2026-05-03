/**
 * Election Guide AI — Quiz Component
 * Interactive multiple-choice quiz with scoring and explanations.
 */
import { t, getLang, onLangChange } from '../utils/i18n.js';
import { quizData } from '../../data/quiz-data.js';
import { isValidAnswerIndex } from '../utils/validators.js';
import { saveQuizProgress } from '../services/firestore.js';
import { getCurrentUser } from '../services/auth.js';

let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let quizStarted = false;
let questions = [];
const QUIZ_SIZE = 5;

/** Render the quiz section */
export function renderQuiz(container) {
  if (!quizStarted) {
    renderQuizStart(container);
  } else if (currentQuestionIndex >= questions.length) {
    renderQuizResult(container);
  } else {
    renderQuizQuestion(container);
  }
}

/** Quiz start screen */
function renderQuizStart(container) {
  container.innerHTML = `
    <div class="section-header">
      <div><div class="section-title">🧠 ${t('quiz.title')}</div>
      <div class="section-subtitle">${t('quiz.subtitle')}</div></div>
    </div>
    <div class="section-body">
      <div class="quiz-container">
        <div class="welcome-message">
          <div class="welcome-icon">🧠</div>
          <h2>${t('quiz.title')}</h2>
          <p>${t('quiz.subtitle')} — ${QUIZ_SIZE} ${t('quiz.question')}s</p>
          <button class="quiz-btn quiz-btn-primary" id="quiz-start-btn" style="margin-top:24px;padding:12px 32px;font-size:1rem;">
            ${t('quiz.start')} →
          </button>
        </div>
      </div>
    </div>
  `;
  document.getElementById('quiz-start-btn')?.addEventListener('click', startQuiz);
}

/** Initialize and start the quiz */
function startQuiz() {
  const lang = getLang();
  const allQ = quizData[lang] || quizData.en;
  // Pick random QUIZ_SIZE questions
  questions = shuffleArray([...allQ]).slice(0, QUIZ_SIZE);
  currentQuestionIndex = 0;
  score = 0;
  answered = false;
  quizStarted = true;
  const container = document.getElementById('section-quiz');
  if (container) renderQuiz(container);
}

/** Render current quiz question */
function renderQuizQuestion(container) {
  const q = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / questions.length) * 100;
  const letters = ['A', 'B', 'C', 'D'];

  container.innerHTML = `
    <div class="section-header">
      <div><div class="section-title">🧠 ${t('quiz.title')}</div></div>
      <div style="display:flex;align-items:center;gap:16px;">
        <div class="quiz-progress">
          <span>${t('quiz.question')} ${currentQuestionIndex + 1} ${t('quiz.of')} ${questions.length}</span>
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
        </div>
        <div class="quiz-score">${t('quiz.score')}: ${score}</div>
      </div>
    </div>
    <div class="section-body">
      <div class="quiz-container">
        <div class="quiz-card glass-panel">
          <div class="question-number">${t('quiz.question')} ${currentQuestionIndex + 1}</div>
          <div class="question-text">${q.question}</div>
          <div class="quiz-options">
            ${q.options.map((opt, i) => `
              <div class="quiz-option" data-index="${i}" role="button" tabindex="0">
                <span class="option-letter">${letters[i]}</span>
                <span>${opt}</span>
              </div>
            `).join('')}
          </div>
          <div id="quiz-explanation" style="display:none;"></div>
        </div>
        <div class="quiz-nav">
          <div></div>
          <button class="quiz-btn quiz-btn-primary" id="quiz-next-btn" style="display:none;">
            ${currentQuestionIndex < questions.length - 1 ? t('quiz.next') + ' →' : t('quiz.finish') + ' 🎉'}
          </button>
        </div>
      </div>
    </div>
  `;

  // Attach option click handlers
  container.querySelectorAll('.quiz-option').forEach(opt => {
    opt.addEventListener('click', () => handleAnswer(parseInt(opt.dataset.index)));
  });

  document.getElementById('quiz-next-btn')?.addEventListener('click', () => {
    answered = false;
    currentQuestionIndex++;
    renderQuiz(container);
  });
}

/** Handle a quiz answer selection */
function handleAnswer(index) {
  if (answered || !isValidAnswerIndex(index)) return;
  answered = true;

  const q = questions[currentQuestionIndex];
  const options = document.querySelectorAll('.quiz-option');

  options.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (i === q.correct) opt.classList.add('correct');
    if (i === index && i !== q.correct) opt.classList.add('wrong');
  });

  if (index === q.correct) score++;

  // Show explanation
  const expEl = document.getElementById('quiz-explanation');
  if (expEl) {
    expEl.style.display = 'block';
    expEl.innerHTML = `<div class="quiz-explanation">💡 <strong>${t('quiz.explanation')}:</strong> ${q.explanation}</div>`;
  }

  // Show next button
  const nextBtn = document.getElementById('quiz-next-btn');
  if (nextBtn) nextBtn.style.display = 'inline-flex';
}

/** Render quiz results */
function renderQuizResult(container) {
  const percent = Math.round((score / questions.length) * 100);
  let message = t('quiz.needsWork');
  let emoji = '📚';
  if (percent >= 80) { message = t('quiz.excellent'); emoji = '🏆'; }
  else if (percent >= 50) { message = t('quiz.good'); emoji = '👍'; }

  container.innerHTML = `
    <div class="section-header">
      <div><div class="section-title">🧠 ${t('quiz.title')}</div></div>
    </div>
    <div class="section-body">
      <div class="quiz-container">
        <div class="quiz-result glass-panel">
          <div style="font-size:4rem;">${emoji}</div>
          <div class="result-label">${t('quiz.result')}</div>
          <div class="result-score text-gradient">${score} / ${questions.length}</div>
          <p style="font-size:1.1rem;margin:8px 0;">${percent}%</p>
          <p style="margin:16px 0;">${message}</p>
          <button class="quiz-btn quiz-btn-primary" id="quiz-restart-btn" style="margin-top:24px;padding:12px 32px;">
            ${t('quiz.restart')} 🔄
          </button>
        </div>
      </div>
    </div>
  `;

  // Save progress
  const user = getCurrentUser();
  saveQuizProgress(user?.uid || null, 'general', {
    score, total: questions.length, percent, completedAt: new Date().toISOString()
  });

  document.getElementById('quiz-restart-btn')?.addEventListener('click', () => {
    quizStarted = false;
    renderQuiz(container);
  });
}

/** Shuffle an array (Fisher-Yates) */
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

onLangChange(() => {
  if (quizStarted) { quizStarted = false; currentQuestionIndex = 0; score = 0; }
  const container = document.getElementById('section-quiz');
  if (container?.classList.contains('active')) renderQuiz(container);
});

export default { renderQuiz };
