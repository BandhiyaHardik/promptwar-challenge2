/**
 * Election Guide AI — Quiz Data
 * Bilingual quiz questions to test user understanding of the election process.
 */

export const quizData = {
  en: [
    {
      id: 'q1', question: 'What is the minimum voting age in India?',
      options: ['16 years', '18 years', '21 years', '25 years'],
      correct: 1, explanation: 'The minimum voting age in India is 18 years, as per the 61st Amendment Act of 1988.'
    },
    {
      id: 'q2', question: 'What does EVM stand for?',
      options: ['Electronic Vote Manager', 'Electronic Voting Machine', 'Election Verification Module', 'Electoral Vote Mechanism'],
      correct: 1, explanation: 'EVM stands for Electronic Voting Machine, used in Indian elections since 1999.'
    },
    {
      id: 'q3', question: 'What is NOTA?',
      options: ['A political party', 'None Of The Above — option to reject all candidates', 'A type of ballot paper', 'A voting method'],
      correct: 1, explanation: 'NOTA (None Of The Above) allows voters to reject all candidates. Introduced by Supreme Court in 2013.'
    },
    {
      id: 'q4', question: 'Who heads the Election Commission of India?',
      options: ['Prime Minister', 'President', 'Chief Election Commissioner', 'Chief Justice'],
      correct: 2, explanation: 'The Election Commission is headed by the Chief Election Commissioner (CEC).'
    },
    {
      id: 'q5', question: 'What is VVPAT?',
      options: ['Voter Verified Paper Audit Trail', 'Very Valid Polling And Tracking', 'Voter Verification Process And Test', 'Vote Value Assessment Tool'],
      correct: 0, explanation: 'VVPAT (Voter Verified Paper Audit Trail) prints a slip showing who you voted for, visible for 7 seconds.'
    },
    {
      id: 'q6', question: 'Which document is the primary ID for voting?',
      options: ['Aadhaar Card', 'PAN Card', 'Voter ID Card (EPIC)', 'Driving License'],
      correct: 2, explanation: 'The EPIC (Electors Photo Identity Card) is the primary ID for voting, though other photo IDs are also accepted.'
    },
    {
      id: 'q7', question: 'What is the Model Code of Conduct?',
      options: ['A law passed by Parliament', 'Guidelines for parties during elections', 'Rules for counting votes', 'A voter registration process'],
      correct: 1, explanation: 'The Model Code of Conduct is a set of guidelines for political parties and candidates during elections, enforced by ECI.'
    },
    {
      id: 'q8', question: 'How many constituencies are there in Lok Sabha?',
      options: ['435', '500', '543', '552'],
      correct: 2, explanation: 'There are 543 constituencies in the Lok Sabha (Lower House of Parliament).'
    },
    {
      id: 'q9', question: 'What ink is used to mark a voter\'s finger?',
      options: ['Regular ink', 'Indelible ink', 'Digital stamp', 'UV ink'],
      correct: 1, explanation: 'Indelible ink is applied to a voter\'s left index finger to prevent duplicate voting. It lasts several days.'
    },
    {
      id: 'q10', question: 'When was the Election Commission of India established?',
      options: ['15 August 1947', '26 January 1950', '25 January 1950', '1 January 1952'],
      correct: 2, explanation: 'The ECI was established on 25 January 1950, one day before India became a Republic.'
    },
    {
      id: 'q11', question: 'What form is used for new voter registration?',
      options: ['Form 1', 'Form 6', 'Form 10', 'Form 17'],
      correct: 1, explanation: 'Form 6 is used for new voter registration. It can be filled online at nvsp.in.'
    },
    {
      id: 'q12', question: 'What happens if NOTA gets the most votes?',
      options: ['Re-election is held', 'The candidate with the highest votes still wins', 'The seat remains vacant', 'The runner-up wins'],
      correct: 1, explanation: 'Even if NOTA gets the highest votes, the candidate with the most votes among the contesting candidates wins.'
    },
    {
      id: 'q13', question: 'Can NRIs vote in Indian elections?',
      options: ['No, never', 'Yes, by postal ballot only', 'Yes, if they appear in person at their constituency', 'Yes, online'],
      correct: 2, explanation: 'NRIs can vote if they are registered and appear in person at their designated polling station in India.'
    },
    {
      id: 'q14', question: 'What is a "hung parliament"?',
      options: ['When Parliament is dissolved', 'When no party gets a clear majority', 'When the Speaker resigns', 'When elections are postponed'],
      correct: 1, explanation: 'A hung parliament occurs when no single party wins enough seats (272+) to form a government on its own.'
    },
    {
      id: 'q15', question: 'How many EVMs can be used in one polling booth?',
      options: ['Only 1', 'Up to 4 ballot units linked to 1 control unit', 'Unlimited', 'Exactly 2'],
      correct: 1, explanation: 'Up to 4 ballot units can be linked to 1 control unit, allowing up to 64 candidates.'
    }
  ],
  hi: [
    {
      id: 'q1', question: 'भारत में मतदान की न्यूनतम आयु क्या है?',
      options: ['16 वर्ष', '18 वर्ष', '21 वर्ष', '25 वर्ष'],
      correct: 1, explanation: '1988 के 61वें संशोधन अधिनियम के अनुसार भारत में मतदान की न्यूनतम आयु 18 वर्ष है।'
    },
    {
      id: 'q2', question: 'EVM का पूरा नाम क्या है?',
      options: ['इलेक्ट्रॉनिक वोट मैनेजर', 'इलेक्ट्रॉनिक वोटिंग मशीन', 'इलेक्शन वेरिफिकेशन मॉड्यूल', 'इलेक्टोरल वोट मैकेनिज्म'],
      correct: 1, explanation: 'EVM का मतलब इलेक्ट्रॉनिक वोटिंग मशीन है, जिसका उपयोग 1999 से भारतीय चुनावों में किया जा रहा है।'
    },
    {
      id: 'q3', question: 'NOTA क्या है?',
      options: ['एक राजनीतिक दल', 'इनमें से कोई नहीं — सभी उम्मीदवारों को अस्वीकार करने का विकल्प', 'एक प्रकार का मतपत्र', 'एक मतदान विधि'],
      correct: 1, explanation: 'NOTA मतदाताओं को सभी उम्मीदवारों को अस्वीकार करने की अनुमति देता है। 2013 में सर्वोच्च न्यायालय द्वारा पेश किया गया।'
    },
    {
      id: 'q4', question: 'भारत निर्वाचन आयोग का प्रमुख कौन होता है?',
      options: ['प्रधानमंत्री', 'राष्ट्रपति', 'मुख्य चुनाव आयुक्त', 'मुख्य न्यायाधीश'],
      correct: 2, explanation: 'निर्वाचन आयोग का नेतृत्व मुख्य चुनाव आयुक्त (CEC) करते हैं।'
    },
    {
      id: 'q5', question: 'VVPAT क्या है?',
      options: ['वोटर वेरिफाइड पेपर ऑडिट ट्रेल', 'वेरी वैलिड पोलिंग एंड ट्रैकिंग', 'वोटर वेरिफिकेशन प्रोसेस एंड टेस्ट', 'वोट वैल्यू असेसमेंट टूल'],
      correct: 0, explanation: 'VVPAT एक पर्ची प्रिंट करता है जो दिखाती है कि आपने किसे वोट दिया, 7 सेकंड के लिए दिखाई देती है।'
    },
    {
      id: 'q6', question: 'मतदान के लिए प्राथमिक पहचान पत्र कौन सा है?',
      options: ['आधार कार्ड', 'पैन कार्ड', 'मतदाता पहचान पत्र (EPIC)', 'ड्राइविंग लाइसेंस'],
      correct: 2, explanation: 'EPIC मतदान के लिए प्राथमिक पहचान पत्र है, हालांकि अन्य फोटो आईडी भी स्वीकार किए जाते हैं।'
    },
    {
      id: 'q7', question: 'आदर्श आचार संहिता क्या है?',
      options: ['संसद द्वारा पारित कानून', 'चुनाव के दौरान पार्टियों के लिए दिशानिर्देश', 'मतगणना के नियम', 'मतदाता पंजीकरण प्रक्रिया'],
      correct: 1, explanation: 'आदर्श आचार संहिता चुनाव के दौरान राजनीतिक दलों और उम्मीदवारों के लिए दिशानिर्देशों का एक सेट है।'
    },
    {
      id: 'q8', question: 'लोकसभा में कितने निर्वाचन क्षेत्र हैं?',
      options: ['435', '500', '543', '552'],
      correct: 2, explanation: 'लोकसभा में 543 निर्वाचन क्षेत्र हैं।'
    },
    {
      id: 'q9', question: 'मतदाता की उंगली पर कौन सी स्याही लगाई जाती है?',
      options: ['साधारण स्याही', 'अमिट स्याही', 'डिजिटल स्टैम्प', 'यूवी स्याही'],
      correct: 1, explanation: 'दोहरे मतदान को रोकने के लिए मतदाता की बाईं तर्जनी पर अमिट स्याही लगाई जाती है।'
    },
    {
      id: 'q10', question: 'भारत निर्वाचन आयोग की स्थापना कब हुई?',
      options: ['15 अगस्त 1947', '26 जनवरी 1950', '25 जनवरी 1950', '1 जनवरी 1952'],
      correct: 2, explanation: 'ECI की स्थापना 25 जनवरी 1950 को हुई, भारत गणतंत्र बनने से एक दिन पहले।'
    }
  ]
};

export default quizData;
