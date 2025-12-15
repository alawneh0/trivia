# Question Database Guide

## Current Status

Each category currently has **15 sample questions**. The goal is to expand to **200 questions per category**.

## Categories

1. **General Knowledge** (🧠) - Current: 15/200
2. **Geography** (🌍) - Current: 15/200
3. **Football** (⚽) - Current: 15/200
4. **Math** (🔢) - Current: 15/200

## Question Format

Each question must follow this exact structure:

```javascript
{
  question: "English question text",
  questionAr: "النص العربي للسؤال",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  optionsAr: ["الخيار ١", "الخيار ٢", "الخيار ٣", "الخيار ٤"],
  correctIndex: 0  // 0-3, index of correct answer
}
```

## Adding Questions

### Option 1: Directly edit `server/extendedQuestions.js`

1. Open `server/extendedQuestions.js`
2. Find the category you want to expand
3. Add questions to the `questions` array
4. Ensure each question has all 5 required fields
5. Verify `correctIndex` is accurate (0-based index)

### Option 2: Use AI to Generate Questions

You can use AI tools (like ChatGPT) with this prompt:

```
Generate 50 [CATEGORY] trivia questions in this exact JSON format:
{
  "question": "English question text?",
  "questionAr": "Arabic translation",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "optionsAr": ["الخيار أ", "الخيار ب", "الخيار ج", "الخيار د"],
  "correctIndex": 0
}

Requirements:
- Questions should be diverse and interesting
- Difficulty: Easy to Medium (for a 15-second timer)
- Ensure Arabic translations are accurate
- correctIndex must be 0, 1, 2, or 3
```

Then copy-paste the generated questions into the appropriate category.

### Option 3: Import from External Sources

If you have questions in CSV or JSON format:

1. Create a script to transform them to the required format
2. Use the template in `server/questionTemplates.js` as reference
3. Validate all fields are present
4. Add to `server/extendedQuestions.js`

## Seeding Firestore

After adding questions to `server/extendedQuestions.js`:

1. Update the seed script to use extended questions:

```javascript
// In scripts/seedFirestore.js, change the import:
const { CATEGORIES } = require('../server/extendedQuestions');
```

2. Run the seeding script:

```bash
cd server
npm run seed
```

3. Verify in Firebase Console:
   - Go to Firestore Database
   - Check the `questions` collection
   - Should see 800 total documents (200 per category)

## Question Guidelines

### General Knowledge
- History, science, culture, famous people
- Mix of easy and medium difficulty
- Avoid overly specialized topics
- Examples: World capitals, famous inventions, basic science

### Geography
- Countries, capitals, landmarks, rivers, mountains
- Mix geographical features and political geography
- Include Middle East and global questions
- Examples: Longest river, highest mountain, country borders

### Football
- World Cup, Champions League, famous players
- Historical moments and records
- Club and national team questions
- Include both classic and modern football

### Math
- Basic arithmetic, percentages, powers, roots
- Quick calculations (15-second timer!)
- No complex algebra or calculus
- Examples: Multiplication, division, percentages, squares

## Quality Checklist

Before seeding to Firestore, verify:

- ✅ Each category has exactly 200 questions
- ✅ All questions have both English and Arabic text
- ✅ All questions have exactly 4 options
- ✅ correctIndex is between 0-3
- ✅ Correct answer is at the specified index
- ✅ No duplicate questions within a category
- ✅ Questions are appropriate difficulty for 15-second timer
- ✅ Arabic translations are accurate and natural
- ✅ Arabic numbers use Eastern Arabic numerals (١٢٣) where appropriate

## Testing Questions

After seeding:

1. Start the local server
2. Create a game and select a category
3. Play through several questions
4. Verify:
   - Questions display correctly in both languages
   - Options are in correct order
   - Correct answer is actually correct
   - No questions repeat within a game session
   - Arabic displays properly with RTL support

## Sample Distribution

Recommended question distribution per category:

| Difficulty | Count | Percentage |
|-----------|-------|------------|
| Easy      | 100   | 50%        |
| Medium    | 80    | 40%        |
| Hard      | 20    | 10%        |

This ensures most players can answer within the 15-second limit while maintaining engagement.

## AI Generation Tips

When using AI to generate questions:

1. **Generate in batches** (20-50 at a time) for better quality
2. **Specify context**: "Questions must be answerable in 15 seconds"
3. **Review translations**: AI Arabic translations may need adjustment
4. **Validate correctIndex**: Always double-check the correct answer
5. **Diversify topics**: Don't let AI generate too many similar questions

## Contributing Questions

If multiple people are adding questions:

1. Assign category ranges to avoid conflicts:
   - Person A: Questions 1-50
   - Person B: Questions 51-100
   - Person C: Questions 101-150
   - Person D: Questions 151-200

2. Use version control to merge changes

3. Review each other's questions for quality

## Backup

Before making major changes:

```bash
# Export current Firestore data
firebase firestore:export gs://your-bucket/backup-$(date +%Y%m%d)

# Or backup the local file
cp server/extendedQuestions.js server/extendedQuestions.backup.js
```

## Next Steps

1. **Immediate**: Expand current 15 questions to 50 per category
2. **Short term**: Reach 100 questions per category
3. **Final goal**: 200 questions per category
4. **Ongoing**: Add new questions regularly based on usage analytics

## Resources

- [Firestore Console](https://console.firebase.google.com)
- [Firebase CLI Documentation](https://firebase.google.com/docs/cli)
- [Google Translate](https://translate.google.com) - For Arabic translations
- Question databases: OpenTriviaDB, Trivia API, etc.

## Troubleshooting

**Arabic not displaying correctly?**
- Check UTF-8 encoding in your editor
- Verify RTL support in browser
- Test with the i18n language switcher

**Questions repeating?**
- Increase pool size to 200 questions
- Check selectUnusedQuestions() logic
- Verify usedQuestionIds is being tracked

**Seed script failing?**
- Check Firebase credentials in .env
- Verify Firestore API is enabled
- Check for duplicate question IDs
