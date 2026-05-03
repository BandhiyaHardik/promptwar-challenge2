/**
 * Election Guide AI — Basic Test Cases
 * Run with: node tests/basic-tests.js
 */

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✅ PASS: ${testName}`);
    passed++;
  } else {
    console.log(`  ❌ FAIL: ${testName}`);
    failed++;
  }
}

console.log('\n🧪 Election Guide AI — Test Suite\n');

// ---- Test 1: Input Sanitizer ----
console.log('📌 Sanitizer Tests');
{
  // Inline sanitizeHTML for Node.js (no DOM needed)
  function sanitizeHTML(input) {
    if (typeof input !== 'string') return '';
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;', '/': '&#x2F;', '`': '&#96;' };
    return input.replace(/[&<>"'/`]/g, char => map[char]);
  }

  function stripTags(input) {
    if (typeof input !== 'string') return '';
    return input.replace(/<[^>]*>/g, '');
  }

  function sanitizeChatInput(input, maxLength = 500) {
    if (typeof input !== 'string') return '';
    let cleaned = stripTags(input).trim();
    if (cleaned.length > maxLength) cleaned = cleaned.substring(0, maxLength);
    return cleaned;
  }

  assert(sanitizeHTML('<script>alert("xss")</script>') === '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;', 'Sanitize HTML escapes tags');
  assert(sanitizeHTML('') === '', 'Sanitize empty string returns empty');
  assert(sanitizeHTML(null) === '', 'Sanitize null returns empty');
  assert(stripTags('<b>bold</b>') === 'bold', 'Strip tags removes HTML');
  assert(sanitizeChatInput('  hello world  ') === 'hello world', 'Chat input trims whitespace');
  assert(sanitizeChatInput('<script>bad</script>') === 'bad', 'Chat input strips script tags');
  assert(sanitizeChatInput('a'.repeat(600)).length === 500, 'Chat input enforces max length');
}

// ---- Test 2: Validators ----
console.log('\n📌 Validator Tests');
{
  function isNotEmpty(value) { return typeof value === 'string' && value.trim().length > 0; }
  function isValidLength(value, min = 1, max = 500) {
    if (typeof value !== 'string') return false;
    const len = value.trim().length;
    return len >= min && len <= max;
  }
  function isValidAnswerIndex(index) { return Number.isInteger(index) && index >= 0 && index <= 3; }

  assert(isNotEmpty('hello') === true, 'isNotEmpty returns true for valid string');
  assert(isNotEmpty('') === false, 'isNotEmpty returns false for empty string');
  assert(isNotEmpty('   ') === false, 'isNotEmpty returns false for whitespace');
  assert(isNotEmpty(null) === false, 'isNotEmpty returns false for null');
  assert(isValidLength('hello', 1, 10) === true, 'isValidLength accepts valid length');
  assert(isValidLength('', 1, 10) === false, 'isValidLength rejects empty');
  assert(isValidAnswerIndex(0) === true, 'Valid answer index 0');
  assert(isValidAnswerIndex(3) === true, 'Valid answer index 3');
  assert(isValidAnswerIndex(4) === false, 'Invalid answer index 4');
  assert(isValidAnswerIndex(-1) === false, 'Invalid answer index -1');
  assert(isValidAnswerIndex(1.5) === false, 'Invalid answer index float');
}

// ---- Test 3: AI Intent Detection ----
console.log('\n📌 AI Intent Detection Tests');
{
  const intentKeywords = {
    voting: ['vote', 'voting', 'how to vote', 'cast', 'ballot', 'poll'],
    registration: ['register', 'registration', 'voter id', 'epic', 'form 6'],
    evm: ['evm', 'electronic voting'],
    nota: ['nota', 'none of the above'],
    documents: ['document', 'documents', 'id proof', 'aadhaar'],
    greeting: ['hello', 'hi', 'hey', 'help'],
  };

  function detectIntent(input) {
    const lower = input.toLowerCase();
    let bestMatch = 'unknown';
    let bestScore = 0;
    for (const [intent, keywords] of Object.entries(intentKeywords)) {
      for (const kw of keywords) {
        if (lower.includes(kw) && kw.length > bestScore) {
          bestMatch = intent;
          bestScore = kw.length;
        }
      }
    }
    return bestMatch;
  }

  assert(detectIntent('How do I vote?') === 'voting', 'Detects voting intent');
  assert(detectIntent('What is NOTA?') === 'nota', 'Detects NOTA intent');
  assert(detectIntent('I need my voter ID') === 'registration', 'Detects registration intent');
  assert(detectIntent('Tell me about EVM') === 'evm', 'Detects EVM intent');
  assert(detectIntent('What documents do I need?') === 'documents', 'Detects documents intent');
  assert(detectIntent('hello') === 'greeting', 'Detects greeting intent');
  assert(detectIntent('random gibberish xyz') === 'unknown', 'Returns unknown for unrecognized input');
  assert(detectIntent('') === 'unknown', 'Returns unknown for empty input');
}

// ---- Test 4: Quiz Scoring ----
console.log('\n📌 Quiz Scoring Tests');
{
  function calculateScore(answers, questions) {
    let score = 0;
    answers.forEach((ans, i) => {
      if (questions[i] && ans === questions[i].correct) score++;
    });
    return score;
  }

  const mockQuestions = [
    { correct: 1 }, { correct: 0 }, { correct: 2 }, { correct: 3 }, { correct: 1 }
  ];

  assert(calculateScore([1, 0, 2, 3, 1], mockQuestions) === 5, 'Perfect score = 5/5');
  assert(calculateScore([0, 0, 0, 0, 0], mockQuestions) === 1, 'Only second correct = 1/5');
  assert(calculateScore([1, 1, 1, 1, 1], mockQuestions) === 2, 'Two correct = 2/5');
  assert(calculateScore([], mockQuestions) === 0, 'No answers = 0/5');
}

// ---- Test 5: i18n ----
console.log('\n📌 i18n Tests');
{
  const translations = {
    en: { chat: { title: 'Ask AI' }, common: { signOut: 'Sign Out' } },
    hi: { chat: { title: 'AI से पूछें' }, common: { signOut: 'साइन आउट' } }
  };

  function t(key, lang = 'en') {
    const keys = key.split('.');
    let result = translations[lang];
    for (const k of keys) { result = result?.[k]; }
    return result || key;
  }

  assert(t('chat.title', 'en') === 'Ask AI', 'English translation works');
  assert(t('chat.title', 'hi') === 'AI से पूछें', 'Hindi translation works');
  assert(t('common.signOut', 'en') === 'Sign Out', 'Nested key works');
  assert(t('nonexistent.key', 'en') === 'nonexistent.key', 'Missing key returns key');
}

// ---- Summary ----
console.log(`\n${'─'.repeat(40)}`);
console.log(`  Total: ${passed + failed} | ✅ Passed: ${passed} | ❌ Failed: ${failed}`);
console.log(`${'─'.repeat(40)}\n`);
process.exit(failed > 0 ? 1 : 0);
