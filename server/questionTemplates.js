/**
 * Question Template Generator
 * 
 * This file contains templates to help generate 200 questions per category.
 * Add your questions following the structure below, then run the seed script.
 */

const QUESTION_TEMPLATES = {
  GENERAL: {
    id: 'GENERAL',
    name: 'General Knowledge',
    nameAr: 'معرفة عامة',
    icon: '🧠',
    color: '#8b5cf6',
    questions: [
      // Template format:
      {
        question: "What is the capital of France?",
        questionAr: "ما هي عاصمة فرنسا؟",
        options: ["London", "Berlin", "Paris", "Madrid"],
        optionsAr: ["لندن", "برلين", "باريس", "مدريد"],
        correctIndex: 2
      },
      {
        question: "Who painted the Mona Lisa?",
        questionAr: "من رسم الموناليزا؟",
        options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
        optionsAr: ["مايكل أنجلو", "ليوناردو دا فينشي", "رافائيل", "دوناتيلو"],
        correctIndex: 1
      },
      // Add 198 more questions here...
    ]
  },

  GEOGRAPHY: {
    id: 'GEOGRAPHY',
    name: 'Geography',
    nameAr: 'جغرافيا',
    icon: '🌍',
    color: '#10b981',
    questions: [
      {
        question: "What is the largest ocean on Earth?",
        questionAr: "ما هو أكبر محيط على الأرض؟",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        optionsAr: ["الأطلسي", "الهندي", "المتجمد الشمالي", "الهادئ"],
        correctIndex: 3
      },
      {
        question: "Which country has the most population?",
        questionAr: "أي دولة لديها أكبر عدد سكان؟",
        options: ["India", "USA", "China", "Indonesia"],
        optionsAr: ["الهند", "الولايات المتحدة", "الصين", "إندونيسيا"],
        correctIndex: 2
      },
      // Add 198 more questions here...
    ]
  },

  FOOTBALL: {
    id: 'FOOTBALL',
    name: 'Football',
    nameAr: 'كرة القدم',
    icon: '⚽',
    color: '#ef4444',
    questions: [
      {
        question: "Who won the FIFA World Cup in 2018?",
        questionAr: "من فاز بكأس العالم FIFA 2018؟",
        options: ["Brazil", "Germany", "France", "Argentina"],
        optionsAr: ["البرازيل", "ألمانيا", "فرنسا", "الأرجنتين"],
        correctIndex: 2
      },
      {
        question: "Which player has won the most Ballon d'Or awards?",
        questionAr: "أي لاعب فاز بأكبر عدد من جوائز الكرة الذهبية؟",
        options: ["Cristiano Ronaldo", "Lionel Messi", "Michel Platini", "Johan Cruyff"],
        optionsAr: ["كريستيانو رونالدو", "ليونيل ميسي", "ميشيل بلاتيني", "يوهان كرويف"],
        correctIndex: 1
      },
      // Add 198 more questions here...
    ]
  },

  MATH: {
    id: 'MATH',
    name: 'Math',
    nameAr: 'رياضيات',
    icon: '🔢',
    color: '#f59e0b',
    questions: [
      {
        question: "What is 15 × 12?",
        questionAr: "ما هو ١٥ × ١٢؟",
        options: ["150", "180", "200", "175"],
        optionsAr: ["١٥٠", "١٨٠", "٢٠٠", "١٧٥"],
        correctIndex: 1
      },
      {
        question: "What is the square root of 144?",
        questionAr: "ما هو الجذر التربيعي لـ ١٤٤؟",
        options: ["10", "11", "12", "13"],
        optionsAr: ["١٠", "١١", "١٢", "١٣"],
        correctIndex: 2
      },
      // Add 198 more questions here...
    ]
  }
};

module.exports = QUESTION_TEMPLATES;
