/**
 * Election Guide AI — AI Engine
 * Rule-based intent detection and response generation.
 * Supports English and Hindi with follow-up suggestions.
 */
import { electionData } from '../../data/election-data.js';
import { getLang } from '../utils/i18n.js';
import { sanitizeChatInput } from '../utils/sanitize.js';

// ---- Intent keyword mappings ----
const intentKeywords = {
  voting: ['vote', 'voting', 'how to vote', 'cast', 'ballot', 'poll', 'मतदान', 'वोट', 'मतदान कैसे'],
  registration: ['register', 'registration', 'enroll', 'voter id', 'epic', 'form 6', 'nvsp', 'पंजीकरण', 'रजिस्टर'],
  evm: ['evm', 'electronic voting', 'machine', 'ईवीएम', 'इलेक्ट्रॉनिक'],
  nota: ['nota', 'none of the above', 'reject', 'नोटा', 'इनमें से कोई नहीं'],
  eci: ['eci', 'election commission', 'commissioner', 'आयोग', 'निर्वाचन'],
  documents: ['document', 'documents', 'id proof', 'id card', 'aadhaar', 'aadhar', 'passport', 'दस्तावेज़', 'दस्तावेज', 'पहचान पत्र'],
  counting: ['counting', 'count', 'result', 'results', 'winner', 'गिनती', 'मतगणना', 'परिणाम'],
  overview: ['election', 'process', 'how elections work', 'what is election', 'explain election', 'चुनाव', 'प्रक्रिया'],
  timeline: ['timeline', 'schedule', 'steps', 'stages', 'phase', 'समयरेखा', 'चरण'],
  greeting: ['hello', 'hi', 'hey', 'namaste', 'नमस्ते', 'हेलो', 'help', 'start'],
  thanks: ['thank', 'thanks', 'धन्यवाद', 'शुक्रिया'],
  quiz: ['quiz', 'test', 'question', 'क्विज़', 'परीक्षा']
};

// Follow-up suggestions per intent
const followUps = {
  en: {
    voting: ['What documents do I need?', 'What is NOTA?', 'What is EVM?'],
    registration: ['How do I vote?', 'What is EPIC?', 'Check election timeline'],
    evm: ['How do I vote using EVM?', 'What is VVPAT?', 'What is NOTA?'],
    nota: ['How do I vote?', 'What is EVM?', 'Tell me about ECI'],
    eci: ['What is Model Code of Conduct?', 'How are elections held?', 'What documents do I need?'],
    documents: ['How do I register to vote?', 'How do I vote?', 'What is EPIC?'],
    counting: ['What is EVM?', 'How do I vote?', 'What is VVPAT?'],
    overview: ['How do I register?', 'How do I vote?', 'Take a quiz'],
    timeline: ['How do I register?', 'How do I vote?', 'What happens on counting day?'],
    greeting: ['How do I vote?', 'What documents do I need?', 'Explain elections', 'What is NOTA?'],
    thanks: ['How do I vote?', 'Take a quiz', 'Check my checklist'],
    quiz: ['Start the quiz from the sidebar!', 'How do I vote?', 'What is EVM?'],
    unknown: ['How do I vote?', 'What is NOTA?', 'Documents needed for voting']
  },
  hi: {
    voting: ['कौन से दस्तावेज़ चाहिए?', 'NOTA क्या है?', 'EVM क्या है?'],
    registration: ['मतदान कैसे करें?', 'EPIC क्या है?', 'चुनाव समयरेखा देखें'],
    evm: ['EVM से मतदान कैसे करें?', 'VVPAT क्या है?', 'NOTA क्या है?'],
    nota: ['मतदान कैसे करें?', 'EVM क्या है?', 'ECI के बारे में बताएं'],
    eci: ['आचार संहिता क्या है?', 'चुनाव कैसे होते हैं?', 'कौन से दस्तावेज़ चाहिए?'],
    documents: ['मतदाता पंजीकरण कैसे करें?', 'मतदान कैसे करें?', 'EPIC क्या है?'],
    counting: ['EVM क्या है?', 'मतदान कैसे करें?', 'VVPAT क्या है?'],
    overview: ['पंजीकरण कैसे करें?', 'मतदान कैसे करें?', 'क्विज़ लें'],
    timeline: ['पंजीकरण कैसे करें?', 'मतदान कैसे करें?', 'मतगणना दिवस पर क्या होता है?'],
    greeting: ['मतदान कैसे करें?', 'कौन से दस्तावेज़ चाहिए?', 'चुनाव समझाएं', 'NOTA क्या है?'],
    thanks: ['मतदान कैसे करें?', 'क्विज़ लें', 'चेकलिस्ट देखें'],
    quiz: ['साइडबार से क्विज़ शुरू करें!', 'मतदान कैसे करें?', 'EVM क्या है?'],
    unknown: ['मतदान कैसे करें?', 'NOTA क्या है?', 'मतदान के लिए दस्तावेज़']
  }
};

/**
 * Detect the user's intent from their message.
 * @param {string} input - Sanitized user input
 * @returns {string} Detected intent key
 */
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

/**
 * Generate a response based on the detected intent.
 * @param {string} intent - The detected intent key
 * @param {string} lang - Language code ('en' or 'hi')
 * @returns {object} { html, followUps }
 */
function generateResponse(intent, lang) {
  const data = electionData;
  let html = '';

  switch (intent) {
    case 'greeting': {
      const greetings = {
        en: `<h4>Hello! 👋 I'm your Election Guide AI</h4><p>I can help you learn about:</p><ul><li><strong>How to vote</strong> — Step-by-step guide</li><li><strong>Voter registration</strong> — How to get your Voter ID</li><li><strong>EVMs & VVPAT</strong> — How voting machines work</li><li><strong>NOTA</strong> — Your right to reject</li><li><strong>Election Commission</strong> — Who runs elections</li><li><strong>Required documents</strong> — What to carry on voting day</li></ul><p>Just ask me anything! 😊</p>`,
        hi: `<h4>नमस्ते! 👋 मैं आपका चुनाव गाइड AI हूं</h4><p>मैं आपको इन विषयों में मदद कर सकता हूं:</p><ul><li><strong>मतदान कैसे करें</strong> — चरण-दर-चरण मार्गदर्शिका</li><li><strong>मतदाता पंजीकरण</strong> — वोटर आईडी कैसे प्राप्त करें</li><li><strong>EVM और VVPAT</strong> — वोटिंग मशीन कैसे काम करती हैं</li><li><strong>NOTA</strong> — अस्वीकार करने का आपका अधिकार</li><li><strong>निर्वाचन आयोग</strong> — चुनाव कौन चलाता है</li><li><strong>आवश्यक दस्तावेज़</strong> — मतदान के दिन क्या ले जाएं</li></ul><p>कुछ भी पूछें! 😊</p>`
      };
      html = greetings[lang] || greetings.en;
      break;
    }
    case 'thanks': {
      html = lang === 'hi'
        ? `<p>आपका स्वागत है! 😊 अगर और कुछ जानना हो तो पूछें।</p>`
        : `<p>You're welcome! 😊 Feel free to ask more questions anytime.</p>`;
      break;
    }
    case 'quiz': {
      html = lang === 'hi'
        ? `<p>🧠 क्विज़ लेने के लिए, साइडबार में <strong>"क्विज़ लें"</strong> पर क्लिक करें! वहां आप अपने चुनावी ज्ञान का परीक्षण कर सकते हैं।</p>`
        : `<p>🧠 To take the quiz, click <strong>"Take a Quiz"</strong> in the sidebar! You can test your election knowledge there.</p>`;
      break;
    }
    case 'voting': {
      const d = data.topics.voting[lang] || data.topics.voting.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol><p>💡 <em>${d.tip}</em></p>`;
      break;
    }
    case 'registration': {
      const d = data.topics.registration[lang] || data.topics.registration.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol><p>💡 <em>${d.tip}</em></p>`;
      break;
    }
    case 'evm': {
      const d = data.topics.evm[lang] || data.topics.evm.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ul>${d.points.map(p => `<li>${p}</li>`).join('')}</ul>`;
      break;
    }
    case 'nota': {
      const d = data.topics.nota[lang] || data.topics.nota.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ul>${d.points.map(p => `<li>${p}</li>`).join('')}</ul>`;
      break;
    }
    case 'eci': {
      const d = data.topics.eci[lang] || data.topics.eci.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ul>${d.points.map(p => `<li>${p}</li>`).join('')}</ul>`;
      break;
    }
    case 'documents': {
      const d = data.topics.documents[lang] || data.topics.documents.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ul>${d.items.map(i => `<li>${i}</li>`).join('')}</ul><p>📌 <em>${d.note}</em></p>`;
      break;
    }
    case 'counting': {
      const d = data.topics.counting[lang] || data.topics.counting.en;
      html = `<h4>${d.title}</h4><p>${d.content}</p><ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>`;
      break;
    }
    case 'overview':
    case 'timeline': {
      const d = data.overview[lang] || data.overview.en;
      html = `<h4>${d.title}</h4><p>${d.summary}</p><ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>`;
      break;
    }
    default: {
      html = lang === 'hi'
        ? `<p>मुझे इस विषय के बारे में ज़्यादा जानकारी नहीं है। कृपया चुनाव से संबंधित कुछ पूछें जैसे:</p><ul><li>मतदान कैसे करें?</li><li>NOTA क्या है?</li><li>कौन से दस्तावेज़ चाहिए?</li><li>EVM क्या है?</li></ul>`
        : `<p>I'm not sure about that. I specialize in election-related topics. Try asking about:</p><ul><li>How to vote?</li><li>What is NOTA?</li><li>Documents needed for voting</li><li>How does EVM work?</li></ul>`;
    }
  }

  return {
    html,
    followUps: (followUps[lang] || followUps.en)[intent] || followUps[lang]?.unknown || followUps.en.unknown
  };
}

/**
 * Main function: Process user input and return AI response.
 * @param {string} rawInput - Raw user input
 * @returns {object} { html, followUps }
 */
export function getAIResponse(rawInput) {
  const input = sanitizeChatInput(rawInput);
  if (!input) {
    const lang = getLang();
    return {
      html: lang === 'hi' ? '<p>कृपया एक प्रश्न टाइप करें।</p>' : '<p>Please type a question.</p>',
      followUps: followUps[lang]?.greeting || followUps.en.greeting
    };
  }
  const intent = detectIntent(input);
  const lang = getLang();
  return generateResponse(intent, lang);
}

export default { getAIResponse };
