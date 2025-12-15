const { db } = require('../server/firebaseAdmin');
const CATEGORIES = require('../server/extendedQuestions');

/**
 * Seed Firestore with questions from the local extendedQuestions.js file
 * This will upload 800 questions (200 per category)
 */
async function seedQuestions() {
  console.log('Starting Firestore seeding...');
  
  try {
    const batch = db.batch();
    let totalQuestions = 0;
    
    // Iterate through each category
    for (const [categoryKey, category] of Object.entries(CATEGORIES)) {
      console.log(`\nProcessing category: ${category.name} (${category.id})`);
      
      // Add each question from this category
      for (let i = 0; i < category.questions.length; i++) {
        const question = category.questions[i];
        const questionRef = db.collection('questions').doc();
        
        batch.set(questionRef, {
          categoryId: category.id,
          question: question.question,
          questionAr: question.questionAr,
          options: question.options,
          optionsAr: question.optionsAr,
          correctIndex: question.correctIndex,
          createdAt: new Date().toISOString()
        });
        
        totalQuestions++;
      }
      
      console.log(`Added ${category.questions.length} questions for ${category.name}`);
    }
    
    // Commit the batch
    await batch.commit();
    console.log(`\n✅ Successfully seeded ${totalQuestions} questions to Firestore!`);
    
    // Verify the data
    const snapshot = await db.collection('questions').get();
    console.log(`\n📊 Total questions in Firestore: ${snapshot.size}`);
    
  } catch (error) {
    console.error('❌ Error seeding Firestore:', error);
    process.exit(1);
  }
}

// Run the seeding
seedQuestions()
  .then(() => {
    console.log('\n✨ Seeding complete!');
    process.exit(0);
  })
  .catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
