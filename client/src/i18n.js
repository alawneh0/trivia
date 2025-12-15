import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            // Landing Page
            "app.title": "TV Trivia Game",
            "app.subtitle": "Host a game on your TV or join with your phone!",
            "landing.hostButton": "Host Game (TV)",
            "landing.joinButton": "Join Game (Mobile)",

            // Host Page - Lobby
            "host.joinTitle": "Join the Game!",
            "host.enterCode": "Enter code or scan QR",
            "host.redTeam": "Red Team",
            "host.blueTeam": "Blue Team",
            "host.startGame": "Start Game",
            "host.creatingGame": "Creating Game...",

            // Host Page - Playing
            "host.question": "Question",
            "host.getReady": "Get Ready...",

            // Host Page - Results
            "host.gameOver": "Game Over!",
            "host.wins": "Wins!",
            "host.tie": "Tie",
            "host.player": "Player",
            "host.team": "Team",
            "host.score": "Score",
            "host.playAgain": "Play Another Round",
            "host.newGame": "New Game (Reset)",

            // Player Page - Join
            "player.joinGame": "Join Game",
            "player.gameCode": "Game Code",
            "player.username": "Username",
            "player.redTeam": "Red Team",
            "player.blueTeam": "Blue Team",
            "player.joinButton": "Join",

            // Player Page - Waiting
            "player.welcome": "Welcome, {{username}}!",
            "player.youAreOn": "You are on the",
            "player.team": "Team",
            "player.waitingForHost": "Waiting for host to start...",

            // Player Page - Playing
            "player.getReady": "Get Ready!",
            "player.lookAtTV": "Look at the TV screen.",
            "player.answerSubmitted": "Answer Submitted! Wait for next question.",

            // Player Page - Ended
            "player.gameOver": "Game Over",
            "player.yourScore": "Your Score:",
            "player.yourScore": "Your Score:",
            "player.exit": "Exit",
            "player.hostDisconnected": "Host disconnected. Game ended.",

            // Language Switcher
            "language.switch": "عربي",
            "language.current": "English"
        }
    },
    ar: {
        translation: {
            // Landing Page
            "app.title": "لعبة الأسئلة التلفزيونية",
            "app.subtitle": "استضف لعبة على التلفاز أو انضم باستخدام هاتفك!",
            "landing.hostButton": "استضافة لعبة (تلفاز)",
            "landing.joinButton": "الانضمام للعبة (موبايل)",

            // Host Page - Lobby
            "host.joinTitle": "انضم للعبة!",
            "host.enterCode": "أدخل الرمز أو امسح الباركود",
            "host.redTeam": "الفريق الأحمر",
            "host.blueTeam": "الفريق الأزرق",
            "host.startGame": "ابدأ اللعبة",
            "host.creatingGame": "جاري إنشاء اللعبة...",

            // Host Page - Playing
            "host.question": "السؤال",
            "host.getReady": "استعد...",

            // Host Page - Results
            "host.gameOver": "انتهت اللعبة!",
            "host.wins": "فاز!",
            "host.tie": "تعادل",
            "host.player": "اللاعب",
            "host.team": "الفريق",
            "host.score": "النقاط",
            "host.playAgain": "جولة أخرى",
            "host.newGame": "لعبة جديدة (إعادة تعيين)",

            // Player Page - Join
            "player.joinGame": "الانضمام للعبة",
            "player.gameCode": "رمز اللعبة",
            "player.username": "اسم المستخدم",
            "player.redTeam": "الفريق الأحمر",
            "player.blueTeam": "الفريق الأزرق",
            "player.joinButton": "انضم",

            // Player Page - Waiting
            "player.welcome": "مرحباً، {{username}}!",
            "player.youAreOn": "أنت في",
            "player.team": "",
            "player.waitingForHost": "في انتظار المضيف للبدء...",

            // Player Page - Playing
            "player.getReady": "استعد!",
            "player.lookAtTV": "انظر إلى شاشة التلفاز.",
            "player.answerSubmitted": "تم إرسال الإجابة! انتظر السؤال التالي.",

            // Player Page - Ended
            "player.gameOver": "انتهت اللعبة",
            "player.yourScore": "نقاطك:",
            "player.exit": "خروج",
            "player.hostDisconnected": "انقطع اتصال المضيف. انتهت اللعبة.",

            // Language Switcher
            "language.switch": "English",
            "language.current": "العربية"
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        },
        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage']
        }
    });

export default i18n;
