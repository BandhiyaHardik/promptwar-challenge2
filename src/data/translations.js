/**
 * Election Guide AI — UI Translations
 * All user-facing strings in English and Hindi.
 */
export const translations = {
  en: {
    appName: 'Election Guide AI',
    appTagline: 'Your Smart Voting Companion',
    nav: { chat: 'Ask AI', timeline: 'Timeline', quiz: 'Quizzes', checklist: 'Checklist', reminders: 'Reminders' },
    navLabels: { explore: 'Explore', tools: 'Tools' },
    chat: {
      title: 'Ask AI Assistant',
      subtitle: 'Powered by Election Intelligence',
      placeholder: 'Ask about voting, registration, EVMs...',
      welcome: 'Empowering Your Vote.',
      welcomeMsg: "I'm your Election Guide AI. I can help you understand the election process, voting steps, and required documents. What can I help you with today?",
      suggestions: ['How do I vote?', 'What is NOTA?', 'Documents needed', 'What is EVM?', 'Election timeline', 'How to register?']
    },
    timeline: {
      title: 'Election Journey',
      subtitle: 'A step-by-step guide to the democratic process.',
      steps: {
        registration: {
          title: 'Voter Registration',
          desc: 'The foundation of voting. Ensure you are on the electoral roll.',
          details: ['Check status on NVSP', 'Fill Form 6 for new registration', 'Update details if moved']
        },
        nomination: {
          title: 'Candidate Nomination',
          desc: 'Candidates file their papers to contest the elections.',
          details: ['Filing of nomination papers', 'Scrutiny of documents', 'Withdrawal period']
        },
        campaign: {
          title: 'Election Campaign',
          desc: 'Parties and candidates share their visions with voters.',
          details: ['Public rallies and speeches', 'Model Code of Conduct', 'Silent period (48hrs before)']
        },
        voting: {
          title: 'Polling Day',
          desc: 'The day you cast your vote at your local booth.',
          details: ['Verification of Voter ID', 'Finger marking with ink', 'Casting vote on EVM']
        },
        results: {
          title: 'Counting & Results',
          desc: 'The finale where votes are counted and winners declared.',
          details: ['Secure EVM transport', 'Transparent counting process', 'Winner declaration']
        }
      }
    },
    checklist: {
      title: 'Voter Checklist',
      subtitle: 'Stay prepared for the election day.',
      items: {
        reg: { title: 'Registration Status', desc: 'Verify your name in the electoral search portal.' },
        docs: { title: 'Photo ID Proof', desc: 'Carry Voter ID, Aadhaar, or other valid photo ID.' },
        booth: { title: 'Know Your Booth', desc: 'Locate your polling station via the Voter Helpline app.' },
        vote: { title: 'Cast Your Vote', desc: 'Reach the booth before closing time (usually 6 PM).' }
      }
    },
    reminders: {
      title: 'Election Schedule',
      subtitle: 'Upcoming milestones for the 2026 cycle.',
      items: {
        roll_out: { title: 'Voter List Publication', desc: 'Final electoral rolls are published.' },
        reg_deadline: { title: 'Registration Deadline', desc: 'Last day to register for upcoming polls.' },
        nomination_start: { title: 'Nomination Begins', desc: 'Candidates start filing their papers.' },
        campaign_start: { title: 'Campaigning Starts', desc: 'Official election window opens.' },
        voting_day: { title: 'Phase 1 Polling', desc: 'The first day of voting in designated states.' }
      }
    },
    common: {
      signOut: 'Sign Out',
      guest: 'Guest User',
      language: 'हिन्दी',
      langLabel: 'Language',
      close: 'Close',
      loading: 'Loading...'
    }
  },
  hi: {
    appName: 'चुनाव गाइड AI',
    appTagline: 'आपका स्मार्ट मतदान साथी',
    nav: { chat: 'AI से पूछें', timeline: 'समयरेखा', quiz: 'क्विज़', checklist: 'चेकलिस्ट', reminders: 'रिमाइंडर' },
    navLabels: { explore: 'जानें', tools: 'टूल्स' },
    chat: {
      title: 'AI सहायक से पूछें',
      subtitle: 'चुनाव इंटेलिजेंस द्वारा संचालित',
      placeholder: 'मतदान, पंजीकरण, EVM के बारे में पूछें...',
      welcome: 'अपने वोट को सशक्त बनाएं।',
      welcomeMsg: 'मैं आपका चुनाव गाइड AI हूं। मैं आपको चुनाव प्रक्रिया, मतदान के चरण और आवश्यक दस्तावेज़ों को समझने में मदद कर सकता हूं। आज मैं आपकी क्या सहायता कर सकता हूं?',
      suggestions: ['मतदान कैसे करें?', 'NOTA क्या है?', 'दस्तावेज़ चाहिए?', 'EVM क्या है?', 'समयरेखा', 'पंजीकरण कैसे करें?']
    },
    timeline: {
      title: 'चुनाव यात्रा',
      subtitle: 'लोकतांत्रिक प्रक्रिया के लिए चरण-दर-चरण मार्गदर्शिका।',
      steps: {
        registration: {
          title: 'मतदाता पंजीकरण',
          desc: 'मतदान की नींव। सुनिश्चित करें कि आप मतदाता सूची में हैं।',
          details: ['NVSP पर स्थिति जांचें', 'नए पंजीकरण के लिए फॉर्म 6 भरें', 'विवरण अपडेट करें']
        },
        nomination: {
          title: 'उम्मीदवार नामांकन',
          desc: 'उम्मीदवार चुनाव लड़ने के लिए अपने कागजात दाखिल करते हैं।',
          details: ['नामांकन पत्र दाखिल करना', 'दस्तावेजों की जांच', 'नाम वापसी की अवधि']
        },
        campaign: {
          title: 'चुनाव प्रचार',
          desc: 'पार्टियां और उम्मीदवार मतदाताओं के साथ अपना दृष्टिकोण साझा करते हैं।',
          details: ['सार्वजनिक रैलियां', 'आदर्श आचार संहिता', 'मौन अवधि (48 घंटे पहले)']
        },
        voting: {
          title: 'मतदान दिवस',
          desc: 'वह दिन जब आप अपने स्थानीय बूथ पर अपना वोट डालते हैं।',
          details: ['वोटर आईडी का सत्यापन', 'स्याही से उंगली पर निशान', 'EVM पर वोट डालना']
        },
        results: {
          title: 'मतगणना और परिणाम',
          desc: 'अंतिम चरण जहां वोटों की गिनती होती है और विजेता घोषित होते हैं।',
          details: ['सुरक्षित EVM परिवहन', 'पारदर्शी मतगणना प्रक्रिया', 'विजेता की घोषणा']
        }
      }
    },
    checklist: {
      title: 'मतदाता चेकलिस्ट',
      subtitle: 'चुनाव के दिन के लिए तैयार रहें।',
      items: {
        reg: { title: 'पंजीकरण स्थिति', desc: 'मतदाता खोज पोर्टल में अपना नाम सत्यापित करें।' },
        docs: { title: 'फोटो आईडी प्रमाण', desc: 'वोटर आईडी, आधार या अन्य वैध फोटो आईडी साथ रखें।' },
        booth: { title: 'अपना बूथ जानें', desc: 'वोटर हेल्पलाइन ऐप के माध्यम से अपना मतदान केंद्र खोजें।' },
        vote: { title: 'अपना वोट डालें', desc: 'समाप्ति समय (आमतौर पर शाम 6 बजे) से पहले बूथ पर पहुंचें।' }
      }
    },
    reminders: {
      title: 'चुनाव कार्यक्रम',
      subtitle: '2026 चक्र के लिए आगामी मील के पत्थर।',
      items: {
        roll_out: { title: 'मतदाता सूची प्रकाशन', desc: 'अंतिम मतदाता सूची प्रकाशित की गई है।' },
        reg_deadline: { title: 'पंजीकरण की अंतिम तिथि', desc: 'आगामी चुनावों के लिए पंजीकरण का अंतिम दिन।' },
        nomination_start: { title: 'नामांकन शुरू', desc: 'उम्मीदवारों ने अपने पर्चे दाखिल करना शुरू कर दिया।' },
        campaign_start: { title: 'प्रचार शुरू', desc: 'आधिकारिक चुनाव विंडो खुल गई है।' },
        voting_day: { title: 'चरण 1 मतदान', desc: 'नामित राज्यों में मतदान का पहला दिन।' }
      }
    },
    common: {
      signOut: 'साइन आउट',
      guest: 'अतिथि उपयोगकर्ता',
      language: 'English',
      langLabel: 'भाषा',
      close: 'बंद करें',
      loading: 'लोड हो रहा है...'
    }
  }
};
export default translations;
