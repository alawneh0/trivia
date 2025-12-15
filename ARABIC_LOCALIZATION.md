# Arabic Localization

This document describes the Arabic localization feature added to the TV Trivia Game application.

## Features

### 1. **Full UI Translation**
- All user interface text is available in both English and Arabic
- Includes all pages: Landing, Host (TV), and Player (Mobile)
- Covers all game states: lobby, playing, and game over

### 2. **Arabic Question Support**
- All 10 football trivia questions have been translated to Arabic
- Question options are also available in Arabic
- Server sends both language versions to clients

### 3. **RTL (Right-to-Left) Support**
- Automatic text direction switching when Arabic is selected
- Proper alignment and layout for Arabic text
- Arabic fonts (Cairo and Tajawal) loaded from Google Fonts

### 4. **Language Switcher**
- Floating button on all pages to toggle between English and Arabic
- Language preference is saved in browser's localStorage
- Seamless switching without page reload

## Implementation Details

### Files Modified/Created

#### Client Side
1. **`src/i18n.js`** (NEW)
   - i18next configuration
   - English and Arabic translations for all UI text
   - Language detection and persistence

2. **`src/components/LanguageSwitcher.jsx`** (NEW)
   - Floating language toggle button
   - Updates document direction (RTL/LTR)
   - Positioned based on current language

3. **`src/pages/Landing.jsx`** (MODIFIED)
   - Added translation hooks
   - Replaced hardcoded text with translation keys

4. **`src/pages/Host.jsx`** (MODIFIED)
   - Added translation hooks
   - Dynamic question and option display based on language
   - All UI text translated

5. **`src/pages/Player.jsx`** (MODIFIED)
   - Added translation hooks
   - Dynamic option display based on language
   - All UI text translated

6. **`src/index.css`** (MODIFIED)
   - Added RTL support styles
   - Arabic font family declarations

7. **`client/index.html`** (MODIFIED)
   - Added Google Fonts for Arabic (Cairo and Tajawal)

#### Server Side
1. **`server/questions.js`** (MODIFIED)
   - Added `questionAr` field for Arabic questions
   - Added `optionsAr` field for Arabic options
   - All 10 questions fully translated

2. **`server/index.js`** (MODIFIED)
   - Updated `sendQuestion` function to send both language versions
   - Clients receive both `question`/`questionAr` and `options`/`optionsAr`

## Usage

### For Users
1. **Switching Language**:
   - Click the language button in the top-right corner (or top-left in Arabic mode)
   - The button shows "عربي" when in English mode, and "English" when in Arabic mode
   - Language preference is automatically saved

2. **Playing in Arabic**:
   - Switch to Arabic before or during the game
   - All UI elements and questions will display in Arabic
   - Text direction automatically changes to RTL

### For Developers

#### Adding New Translations
To add translations for new UI text:

1. Add the key to `src/i18n.js`:
```javascript
en: {
    translation: {
        "your.key": "English text"
    }
},
ar: {
    translation: {
        "your.key": "النص العربي"
    }
}
```

2. Use in components:
```javascript
const { t } = useTranslation();
<div>{t('your.key')}</div>
```

#### Adding New Questions
To add new questions with Arabic support:

1. Add to `server/questions.js`:
```javascript
{
    question: "English question?",
    questionAr: "السؤال بالعربية؟",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    optionsAr: ["خيار 1", "خيار 2", "خيار 3", "خيار 4"],
    correctIndex: 0
}
```

## Translation Keys Reference

### Landing Page
- `app.title` - App title
- `app.subtitle` - App subtitle
- `landing.hostButton` - Host game button
- `landing.joinButton` - Join game button

### Host Page
- `host.joinTitle` - Join game title
- `host.enterCode` - Enter code instruction
- `host.redTeam` / `host.blueTeam` - Team names
- `host.startGame` - Start game button
- `host.question` - Question label
- `host.gameOver` - Game over message
- `host.wins` - Wins message
- `host.playAgain` / `host.newGame` - Game control buttons

### Player Page
- `player.joinGame` - Join game title
- `player.gameCode` / `player.username` - Form labels
- `player.welcome` - Welcome message
- `player.waitingForHost` - Waiting message
- `player.answerSubmitted` - Answer confirmation
- `player.yourScore` - Score label

## Dependencies

### NPM Packages
- `i18next` - Core internationalization framework
- `react-i18next` - React bindings for i18next
- `i18next-browser-languagedetector` - Automatic language detection

### Fonts
- **Cairo** - Modern Arabic font (weights: 400, 600, 700)
- **Tajawal** - Alternative Arabic font (weights: 400, 500, 700)

## Browser Support
- All modern browsers with localStorage support
- RTL support in all major browsers
- Google Fonts loaded from CDN

## Future Enhancements
- Add more languages (French, Spanish, etc.)
- Voice-over support for questions
- Accessibility improvements for RTL layouts
- Custom font selection
