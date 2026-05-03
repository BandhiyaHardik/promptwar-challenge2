/**
 * Election Guide AI — Election Data
 * Comprehensive election process content in English and Hindi.
 * Covers the Indian electoral system with educational, unbiased content.
 */

export const electionData = {
  // ---- Election Process Overview ----
  overview: {
    en: {
      title: "The Indian Election Process",
      summary: "India conducts the world's largest democratic exercise. The Election Commission of India (ECI) oversees free and fair elections at national, state, and local levels.",
      steps: [
        "Voter Registration — Citizens register on the electoral roll",
        "Announcement — ECI announces election dates and schedule",
        "Nomination — Candidates file nomination papers",
        "Campaigning — Parties campaign for votes",
        "Voting Day — Citizens cast their votes at polling booths",
        "Counting — Votes are counted (EVMs opened)",
        "Results — Winners are declared and government is formed"
      ]
    },
    hi: {
      title: "भारतीय चुनाव प्रक्रिया",
      summary: "भारत दुनिया का सबसे बड़ा लोकतांत्रिक अभ्यास करता है। भारत निर्वाचन आयोग (ECI) राष्ट्रीय, राज्य और स्थानीय स्तर पर स्वतंत्र और निष्पक्ष चुनावों की देखरेख करता है।",
      steps: [
        "मतदाता पंजीकरण — नागरिक मतदाता सूची में पंजीकरण कराते हैं",
        "घोषणा — ECI चुनाव की तारीखें और कार्यक्रम की घोषणा करता है",
        "नामांकन — उम्मीदवार नामांकन पत्र दाखिल करते हैं",
        "प्रचार — पार्टियां वोट के लिए प्रचार करती हैं",
        "मतदान दिवस — नागरिक मतदान केंद्रों पर अपना वोट डालते हैं",
        "मतगणना — वोटों की गिनती होती है (EVM खोले जाते हैं)",
        "परिणाम — विजेताओं की घोषणा और सरकार का गठन"
      ]
    }
  },

  // ---- Topic-specific content ----
  topics: {
    registration: {
      en: {
        title: "Voter Registration",
        content: "Every Indian citizen aged 18+ can register as a voter. You can register online through the National Voter Service Portal (NVSP) or visit your nearest Electoral Registration Office.",
        steps: [
          "Visit nvsp.in or download the Voter Helpline app",
          "Fill Form 6 (for new registration)",
          "Upload a passport-size photo",
          "Provide proof of age and address",
          "Submit the form online or at the ERO office",
          "Track your application status online",
          "Receive your Voter ID card (EPIC)"
        ],
        tip: "You can also check if your name is already on the voter list at electoralsearch.eci.gov.in"
      },
      hi: {
        title: "मतदाता पंजीकरण",
        content: "18 वर्ष से अधिक आयु का प्रत्येक भारतीय नागरिक मतदाता के रूप में पंजीकरण करा सकता है। आप राष्ट्रीय मतदाता सेवा पोर्टल (NVSP) के माध्यम से ऑनलाइन पंजीकरण कर सकते हैं।",
        steps: [
          "nvsp.in पर जाएं या वोटर हेल्पलाइन ऐप डाउनलोड करें",
          "फॉर्म 6 भरें (नए पंजीकरण के लिए)",
          "पासपोर्ट साइज फोटो अपलोड करें",
          "आयु और पते का प्रमाण दें",
          "फॉर्म ऑनलाइन या ERO कार्यालय में जमा करें",
          "अपने आवेदन की स्थिति ऑनलाइन ट्रैक करें",
          "अपना वोटर आईडी कार्ड (EPIC) प्राप्त करें"
        ],
        tip: "आप electoralsearch.eci.gov.in पर भी जांच सकते हैं कि आपका नाम मतदाता सूची में है या नहीं"
      }
    },
    voting: {
      en: {
        title: "How to Vote",
        content: "Voting in India is done using Electronic Voting Machines (EVMs). The process is simple, secure, and takes just a few minutes.",
        steps: [
          "Find your polling booth (check on Voter Helpline app or ECI website)",
          "Carry your Voter ID or any approved photo ID",
          "Go to your assigned polling booth on election day",
          "Stand in the queue and wait for your turn",
          "Show your ID to the polling officer for verification",
          "Get your finger marked with indelible ink",
          "Go to the EVM and press the button next to your chosen candidate",
          "Verify on the VVPAT slip (visible for 7 seconds)",
          "Exit the booth — you've voted!"
        ],
        tip: "Voting hours are typically 7 AM to 6 PM. Go early to avoid long queues!"
      },
      hi: {
        title: "मतदान कैसे करें",
        content: "भारत में मतदान इलेक्ट्रॉनिक वोटिंग मशीन (EVM) का उपयोग करके किया जाता है। प्रक्रिया सरल, सुरक्षित है और बस कुछ मिनट लगते हैं।",
        steps: [
          "अपना मतदान केंद्र खोजें (वोटर हेल्पलाइन ऐप या ECI वेबसाइट पर जांचें)",
          "अपना वोटर आईडी या कोई स्वीकृत फोटो आईडी लेकर जाएं",
          "चुनाव के दिन अपने निर्धारित मतदान केंद्र पर जाएं",
          "कतार में खड़े हों और अपनी बारी का इंतजार करें",
          "सत्यापन के लिए पोलिंग अधिकारी को अपना आईडी दिखाएं",
          "अपनी उंगली पर अमिट स्याही लगवाएं",
          "EVM पर जाएं और अपने चुने हुए उम्मीदवार के बगल में बटन दबाएं",
          "VVPAT पर्ची पर सत्यापित करें (7 सेकंड के लिए दिखाई देती है)",
          "बूथ से बाहर निकलें — आपने मतदान कर लिया!"
        ],
        tip: "मतदान का समय आमतौर पर सुबह 7 बजे से शाम 6 बजे तक होता है। लंबी कतारों से बचने के लिए जल्दी जाएं!"
      }
    },
    evm: {
      en: {
        title: "Electronic Voting Machine (EVM)",
        content: "EVMs are used in Indian elections since 1999. They are standalone, battery-operated machines that record and count votes electronically.",
        points: [
          "EVMs have two units: Ballot Unit and Control Unit",
          "Each EVM can record up to 64 candidates",
          "EVMs are not connected to the internet — no hacking possible",
          "VVPAT (paper trail) was added for voter verification",
          "EVMs are stored securely and sealed before elections",
          "Random checking of VVPAT slips is done to verify accuracy"
        ]
      },
      hi: {
        title: "इलेक्ट्रॉनिक वोटिंग मशीन (EVM)",
        content: "भारतीय चुनावों में 1999 से EVM का उपयोग किया जा रहा है। ये स्वतंत्र, बैटरी से चलने वाली मशीनें हैं जो इलेक्ट्रॉनिक रूप से वोट दर्ज और गिनती करती हैं।",
        points: [
          "EVM के दो भाग होते हैं: बैलट यूनिट और कंट्रोल यूनिट",
          "प्रत्येक EVM 64 उम्मीदवारों तक दर्ज कर सकती है",
          "EVM इंटरनेट से जुड़ी नहीं होतीं — हैकिंग संभव नहीं",
          "मतदाता सत्यापन के लिए VVPAT (पेपर ट्रेल) जोड़ा गया",
          "चुनाव से पहले EVM सुरक्षित रूप से संग्रहीत और सील की जाती हैं",
          "सटीकता सत्यापित करने के लिए VVPAT पर्चियों की यादृच्छिक जांच की जाती है"
        ]
      }
    },
    nota: {
      en: {
        title: "NOTA (None of the Above)",
        content: "NOTA is an option on the EVM that allows voters to reject all candidates. It was introduced by the Supreme Court of India in 2013.",
        points: [
          "NOTA appears as the last option on the EVM",
          "It allows voters to express disapproval of all candidates",
          "NOTA votes are counted but do not affect the result",
          "Even if NOTA gets the most votes, the candidate with the highest votes wins",
          "NOTA protects voter secrecy — no one knows you rejected all candidates",
          "It encourages parties to field better candidates"
        ]
      },
      hi: {
        title: "NOTA (इनमें से कोई नहीं)",
        content: "NOTA EVM पर एक विकल्प है जो मतदाताओं को सभी उम्मीदवारों को अस्वीकार करने की अनुमति देता है। इसे 2013 में भारत के सर्वोच्च न्यायालय द्वारा पेश किया गया था।",
        points: [
          "NOTA EVM पर अंतिम विकल्प के रूप में दिखाई देता है",
          "यह मतदाताओं को सभी उम्मीदवारों के प्रति असंतोष व्यक्त करने की अनुमति देता है",
          "NOTA वोट गिने जाते हैं लेकिन परिणाम को प्रभावित नहीं करते",
          "भले ही NOTA को सबसे अधिक वोट मिलें, सबसे अधिक वोट वाला उम्मीदवार जीतता है",
          "NOTA मतदाता गोपनीयता की रक्षा करता है",
          "यह पार्टियों को बेहतर उम्मीदवार खड़ा करने के लिए प्रोत्साहित करता है"
        ]
      }
    },
    eci: {
      en: {
        title: "Election Commission of India (ECI)",
        content: "The ECI is an autonomous constitutional body responsible for administering elections in India. It was established on January 25, 1950.",
        points: [
          "ECI is headed by the Chief Election Commissioner (CEC)",
          "It can have up to 2 additional Election Commissioners",
          "ECI prepares and updates the electoral rolls",
          "It schedules elections and enforces the Model Code of Conduct",
          "ECI registers political parties and allots election symbols",
          "It monitors election expenditure of candidates",
          "ECI ensures level playing field for all parties"
        ]
      },
      hi: {
        title: "भारत निर्वाचन आयोग (ECI)",
        content: "ECI एक स्वायत्त संवैधानिक निकाय है जो भारत में चुनावों के संचालन के लिए जिम्मेदार है। इसकी स्थापना 25 जनवरी 1950 को हुई थी।",
        points: [
          "ECI का नेतृत्व मुख्य चुनाव आयुक्त (CEC) करते हैं",
          "इसमें 2 अतिरिक्त चुनाव आयुक्त हो सकते हैं",
          "ECI मतदाता सूची तैयार और अद्यतन करता है",
          "यह चुनावों का कार्यक्रम निर्धारित करता है और आदर्श आचार संहिता लागू करता है",
          "ECI राजनीतिक दलों का पंजीकरण करता है और चुनाव चिन्ह आवंटित करता है",
          "यह उम्मीदवारों के चुनाव खर्च की निगरानी करता है",
          "ECI सभी दलों के लिए समान अवसर सुनिश्चित करता है"
        ]
      }
    },
    documents: {
      en: {
        title: "Documents Required for Voting",
        content: "You need a valid photo ID to vote. Here are the accepted documents:",
        items: [
          "Voter ID Card (EPIC) — Primary ID",
          "Aadhaar Card",
          "Passport",
          "Driving License",
          "PAN Card",
          "Government Photo ID Card",
          "Bank/Post Office Passbook with Photo",
          "MNREGA Job Card"
        ],
        note: "Any one of these documents is sufficient. The polling officer will verify your identity."
      },
      hi: {
        title: "मतदान के लिए आवश्यक दस्तावेज़",
        content: "मतदान के लिए आपको एक वैध फोटो आईडी की आवश्यकता है। यहां स्वीकृत दस्तावेज़ हैं:",
        items: [
          "मतदाता पहचान पत्र (EPIC) — प्राथमिक आईडी",
          "आधार कार्ड",
          "पासपोर्ट",
          "ड्राइविंग लाइसेंस",
          "पैन कार्ड",
          "सरकारी फोटो आईडी कार्ड",
          "फोटो वाली बैंक/डाकघर पासबुक",
          "मनरेगा जॉब कार्ड"
        ],
        note: "इनमें से कोई भी एक दस्तावेज़ पर्याप्त है। पोलिंग अधिकारी आपकी पहचान सत्यापित करेगा।"
      }
    },
    counting: {
      en: {
        title: "Vote Counting Process",
        content: "Vote counting happens on a designated day after the election. The process is transparent and monitored by observers.",
        steps: [
          "EVMs are brought to the counting center under strict security",
          "Seals on EVMs are verified by candidates/agents",
          "Counting begins round by round (each round = a set of EVMs)",
          "Results are displayed on a large screen",
          "VVPAT slips of 5 random booths per constituency are verified",
          "Results are compiled and the winner is declared",
          "The winning candidate receives a certificate of election"
        ]
      },
      hi: {
        title: "मतगणना प्रक्रिया",
        content: "मतगणना चुनाव के बाद एक निर्धारित दिन होती है। प्रक्रिया पारदर्शी होती है और पर्यवेक्षकों द्वारा निगरानी की जाती है।",
        steps: [
          "EVMs को कड़ी सुरक्षा में मतगणना केंद्र लाया जाता है",
          "EVMs पर सील उम्मीदवारों/एजेंटों द्वारा सत्यापित की जाती हैं",
          "राउंड दर राउंड मतगणना शुरू होती है",
          "परिणाम बड़ी स्क्रीन पर प्रदर्शित होते हैं",
          "प्रति निर्वाचन क्षेत्र 5 यादृच्छिक बूथों की VVPAT पर्चियां सत्यापित की जाती हैं",
          "परिणाम संकलित होते हैं और विजेता घोषित किया जाता है",
          "विजेता उम्मीदवार को निर्वाचन प्रमाण पत्र प्राप्त होता है"
        ]
      }
    }
  }
};

export default electionData;
