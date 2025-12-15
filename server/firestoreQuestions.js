const { db } = require('./firebaseAdmin');

// Category definitions (metadata)
const CATEGORIES = {
  GENERAL: {
    id: 'GENERAL',
    name: 'General Knowledge',
    nameAr: 'معرفة عامة',
    icon: '🧠',
    color: '#8b5cf6',
    timeLimit: 15
  },
  GEOGRAPHY: {
    id: 'GEOGRAPHY',
    name: 'Geography',
    nameAr: 'جغرافيا',
    icon: '🌍',
    color: '#10b981',
    timeLimit: 15
  },
  FOOTBALL: {
    id: 'FOOTBALL',
    name: 'Football',
    nameAr: 'كرة القدم',
    icon: '⚽',
    color: '#ef4444',
    timeLimit: 15
  },
  MATH: {
    id: 'MATH',
    name: 'Math',
    nameAr: 'رياضيات',
    icon: '🔢',
    color: '#f59e0b',
    timeLimit: 10
  },
  MIX: {
    id: 'MIX',
    name: 'Mix',
    nameAr: 'خليط',
    icon: '🎲',
    color: '#ec4899',
    timeLimit: 15
  }
};

/**
 * Get all questions for a specific category from Firestore
 * @param {string} categoryId - The category ID (GENERAL, GEOGRAPHY, etc.)
 * @returns {Promise<Array>} Array of question objects
 */
async function getQuestionsByCategory(categoryId) {
  try {
    const questionsSnapshot = await db
      .collection('questions')
      .where('categoryId', '==', categoryId)
      .get();
    
    const questions = [];
    questionsSnapshot.forEach(doc => {
      questions.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return questions;
  } catch (error) {
    console.error(`Error fetching questions for category ${categoryId}:`, error);
    return [];
  }
}

/**
 * Get random questions for a category, excluding used questions
 * @param {string} categoryId - The category ID (or MIX for all categories)
 * @param {number} count - Number of questions to retrieve
 * @param {Array} usedQuestionIds - Array of already used question IDs
 * @returns {Promise<Array>} Array of question objects
 */
async function getRandomQuestions(categoryId, count, usedQuestionIds = []) {
  try {
    let allQuestions;
    
    // If MIX category, get questions from all categories
    if (categoryId === 'MIX') {
      const allCategories = ['GENERAL', 'GEOGRAPHY', 'FOOTBALL', 'MATH'];
      const questionPromises = allCategories.map(cat => getQuestionsByCategory(cat));
      const questionArrays = await Promise.all(questionPromises);
      allQuestions = questionArrays.flat();
    } else {
      allQuestions = await getQuestionsByCategory(categoryId);
    }
    
    // Filter out used questions
    let availableQuestions = allQuestions.filter(
      q => !usedQuestionIds.includes(q.id)
    );
    
    // If we've used all questions, reset and use all questions
    if (availableQuestions.length === 0) {
      console.log(`All questions used for category ${categoryId}, resetting pool`);
      availableQuestions = allQuestions;
    }
    
    // Shuffle and take the requested count
    const shuffled = availableQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  } catch (error) {
    console.error(`Error getting random questions for category ${categoryId}:`, error);
    return [];
  }
}

/**
 * Get all categories metadata
 * @returns {Object} Categories object
 */
function getCategoriesMetadata() {
  return CATEGORIES;
}

module.exports = {
  CATEGORIES,
  getQuestionsByCategory,
  getRandomQuestions,
  getCategoriesMetadata
};
