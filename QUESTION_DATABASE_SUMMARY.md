# Question Database Summary

## Overview
The extended question database now contains **800 total questions** (200 per category) with bilingual support (English/Arabic).

## Categories

### 1. GENERAL KNOWLEDGE (🧠)
- **Questions**: 200
- **Time Limit**: 15 seconds per question
- **Topics**: World capitals, history, science, geography, culture, famous people, inventions, space, languages, and general trivia
- **Color**: #8b5cf6 (Purple)

### 2. GEOGRAPHY (🌍)
- **Questions**: 200
- **Time Limit**: 15 seconds per question
- **Topics**: Capitals, countries, continents, oceans, rivers, mountains, deserts, islands, landmarks, and world geography
- **Color**: #10b981 (Green)

### 3. FOOTBALL (⚽)
- **Questions**: 200
- **Time Limit**: 15 seconds per question
- **Topics**: World Cup, Champions League, players, teams, records, rules, stadiums, trophies, managers, and soccer history
- **Color**: #ef4444 (Red)

### 4. MATH (🔢)
- **Questions**: 200
- **Time Limit**: **10 seconds per question** (faster for quick calculations)
- **Topics**: Arithmetic, multiplication, division, percentages, squares, roots, addition, subtraction, and mental math
- **Color**: #f59e0b (Orange)

## Key Features

### Bilingual Support
- All questions include both English and Arabic text
- Arabic text uses Eastern Arabic numerals (٠١٢٣٤٥٦٧٨٩)
- Questions: `question` (English), `questionAr` (Arabic)
- Options: `options` (English), `optionsAr` (Arabic)

### Dynamic Time Limits
- Each category now has its own `timeLimit` property
- MATH category has a shorter 10-second timer for quick calculations
- Other categories maintain the standard 15-second timer
- Server automatically applies the correct time limit based on selected category

### Question Format
```javascript
{
  question: "English question text",
  questionAr: "Arabic question text",
  options: ["Option 1", "Option 2", "Option 3", "Option 4"],
  optionsAr: ["خيار ١", "خيار ٢", "خيار ٣", "خيار ٤"],
  correctIndex: 2 // 0-based index of correct answer
}
```

## File Locations

- **Question Database**: `/server/extendedQuestions.js`
- **Server Logic**: `/server/index.js` (updated to use category-specific time limits)
- **Original Questions**: `/server/questions.js` (kept for reference/backup)

## Usage in Game

1. Host starts a game
2. Players vote on category during voting phase
3. System selects winning category based on votes
4. Server loads 200 questions from selected category
5. Questions are served with category-specific time limit
6. MATH questions get 10 seconds, all others get 15 seconds

## Implementation Details

### Server Changes
The server now reads the `timeLimit` from each category:
```javascript
const category = CATEGORIES[categoryId.toUpperCase()];
const questionDuration = category?.timeLimit || GAME_DURATION_SEC;
```

This allows:
- Dynamic timer adjustment per category
- Backward compatibility (falls back to 15 seconds if timeLimit not specified)
- Future extensibility for custom timers per category

## Question Quality
- All questions are multiple choice with 4 options
- Difficulty ranges from easy to medium
- Suitable for family gameplay
- Topics are diverse and engaging
- Math questions designed for quick mental calculation

## Next Steps
If you want to seed these questions to Firestore:
```bash
cd server
npm run seed
```

This will populate your Firestore database with all 800 questions across 4 categories.
