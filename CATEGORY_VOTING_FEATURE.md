# Category Voting Feature Documentation

## Overview
Players now vote for question categories at the start of each round. The category with the most votes is selected, and questions from that category are used for the round.

## Features Implemented

### 1. **Four Question Categories**
Each category has 15 unique questions in both English and Arabic:

| Category | Icon | Color | Description |
|----------|------|-------|-------------|
| **General Knowledge** | 🧠 | Purple (#8b5cf6) | General trivia and facts |
| **Geography** | 🌍 | Green (#10b981) | Countries, capitals, landmarks |
| **Football & World Cup** | ⚽ | Red (#ef4444) | European leagues, World Cup history |
| **Basic Math** | 🔢 | Orange (#f59e0b) | Simple math problems and puzzles |

### 2. **Voting Mechanics**

#### For Players:
- **10-second voting period** after game starts
- Beautiful card-based selection UI with icons
- Visual feedback when vote is submitted
- Can change vote during voting period
- Voting ends early if all players vote

#### For Host (TV):
- **Real-time voting display** showing all categories
- Live vote counts for each category
- Leading category highlighted with animations
- Visual indicator when category is selected
- Tiebreaker notification if random selection occurs

### 3. **Smart Category Selection**

**Voting Results:**
- Category with most votes wins
- In case of tie: Random selection from tied categories
- If no votes: Random selection from all categories

**Visual Feedback:**
- 3-second display of selected category with icon and name
- Special indicator for tiebreaker selections
- Smooth transition to game start

### 4. **Question Pool Management**

**Per Category:**
- Questions are tracked separately for each category
- No question repeats within same category across rounds
- Automatic reset when category questions exhausted
- Play Again uses same category filtering

### 5. **UI/UX Enhancements**

#### Animations:
- ✅ Smooth fade-in effects
- ✅ Hover animations on category cards
- ✅ Pulse animation for leading category
- ✅ Scale effects for selected items
- ✅ GPU-accelerated for TV performance

#### Accessibility:
- ✅ Full RTL (Arabic) support
- ✅ Reduced motion support for older TVs
- ✅ High contrast colors
- ✅ Large touch targets for mobile

#### Browser Compatibility:
- ✅ Optimized for TV browsers (WebOS, Tizen, Android TV)
- ✅ Works on all modern mobile browsers
- ✅ No dependencies on advanced CSS features
- ✅ Fallback animations for older devices

## Game Flow

```
1. Host clicks "Start Game" or "Play Again"
   ↓
2. Server emits 'voting_started' with categories
   ↓
3. Players see category selection cards (10 seconds)
   ↓
4. Players vote by clicking category cards
   ↓
5. Server tracks votes in real-time
   ↓
6. Host sees live voting progress
   ↓
7. Timer ends OR all players vote
   ↓
8. Server determines winning category
   ↓
9. Server emits 'category_selected'
   ↓
10. Both host and players see selected category (3 seconds)
    ↓
11. Game starts with questions from selected category
```

## Technical Implementation

### Server (`server/index.js`)

**New Events:**
- `voting_started` - Sent when voting begins
- `vote_category` - Received when player votes
- `voting_update` - Sent with real-time vote counts
- `category_selected` - Sent when category is finalized

**New Functions:**
- `startCategoryVoting(gameId)` - Initiates voting phase
- `finalizeCategoryVoting(gameId)` - Determines winner and handles ties
- Updated `selectUnusedQuestions()` - Filters by selected category

### Client Components

**Player.jsx:**
- New state: `categories`, `selectedCategory`, `hasVoted`
- New step: `VOTING`
- New function: `voteForCategory(categoryId)`
- Card-based voting UI with animations

**Host.jsx:**
- New state: `categories`, `categoryVotes`, `selectedCategory`, `isTieBreaker`
- New status: `VOTING`
- Real-time voting progress display
- Leading category visual indicators

### Styling (`App.css`)

**New Classes:**
- `.category-card` - Player voting cards
- `.category-vote-card` - Host display cards
- TV-optimized animations
- RTL support
- Reduced motion support

## Configuration

### Voting Duration
Default: 10 seconds (configurable in `server/index.js`)
```javascript
const VOTING_DURATION_SEC = 10;
```

### Questions Per Round
Default: 10 questions (can be changed in voting finalization)
```javascript
game.questions = selectUnusedQuestions(game, 10);
```

## Future Enhancements

Potential additions:
- [ ] Custom categories (admin-defined)
- [ ] Player-suggested categories
- [ ] Category statistics (most popular)
- [ ] Difficulty levels per category
- [ ] Mixed category rounds
- [ ] Category streak bonuses

## Testing Checklist

- [x] Voting completes after 10 seconds
- [x] Voting completes early if all players vote
- [x] Tiebreaker works correctly
- [x] Vote counts update in real-time
- [x] Questions match selected category
- [x] No question repetition within category
- [x] RTL support works correctly
- [x] Animations smooth on TV browsers
- [x] Mobile responsiveness maintained

## Known Limitations

1. **Question Pool Size**: Each category has 15 questions. After using all questions, pool auto-resets
2. **Voting Time**: Fixed 10 seconds (no dynamic adjustment)
3. **Category Icons**: Using emojis (ensure font support on target TVs)

## Support

For issues or questions about the category voting feature, check:
- Server logs for voting process debugging
- Browser console for client-side issues
- Network tab for socket event verification
