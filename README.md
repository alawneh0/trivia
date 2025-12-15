# TV Game App 🎮📺

A real-time multiplayer trivia game designed for TV displays with mobile player interaction. Players join using QR codes or join codes, vote for question categories, and compete in fast-paced quiz rounds with full Arabic/English support.

## Features ✨

- 🖥️ **TV Host Display**: Beautiful full-screen interface for TVs
- 📱 **Mobile Player Interface**: Join and play from any mobile device
- 🌐 **Real-time Sync**: WebSocket-based instant updates
- 🗳️ **Category Voting**: Players vote on question categories before each round
- 🌍 **Bilingual Support**: Full English and Arabic (RTL) support
- ⚡ **Auto-Advance**: Questions advance automatically when all players answer
- 🔄 **Smart Question Pool**: No question repetition within game sessions
- 📊 **Live Scoring**: Real-time score updates and leaderboards

## Tech Stack 🛠️

### Frontend (Client)
- React 19 + Vite
- React Router for navigation
- Socket.io-client for real-time communication
- i18next for internationalization
- QRCode.react for join codes

### Backend (Server)
- Node.js + Express
- Socket.io for WebSocket communication
- Firebase Admin SDK for Firestore
- Google Cloud Platform for deployment

### Database
- Cloud Firestore (200+ questions per category)

## Architecture 🏗️

```
┌─────────────┐         WebSocket          ┌──────────────┐
│  TV Host    │◄─────────────────────────►│              │
│  (Browser)  │                            │   Node.js    │
└─────────────┘                            │   Server     │
                                           │  (Cloud Run) │
┌─────────────┐         WebSocket          │              │
│  Player 1   │◄─────────────────────────►│              │
│  (Mobile)   │                            └──────┬───────┘
└─────────────┘                                   │
                                                  │
┌─────────────┐                                   │ Firebase
│  Player 2   │                                   │  Admin
│  (Mobile)   │                                   │   SDK
└─────────────┘                                   ▼
                                           ┌──────────────┐
       ...                                 │  Firestore   │
                                           │  (Questions) │
┌─────────────┐                            └──────────────┘
│  Player N   │
│  (Mobile)   │
└─────────────┘
```

## Local Development 💻

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project (for Firestore)

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd tv-game-app
```

2. **Install dependencies**
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. **Configure Firebase**

Create a Firebase project at https://console.firebase.google.com

Download service account key:
- Go to Project Settings → Service Accounts
- Click "Generate New Private Key"
- Save as `firebase-key.json` in server directory

4. **Setup environment variables**

Server `.env`:
```bash
cd server
cp .env.example .env
# Edit .env and add your Firebase credentials
```

Client `.env`:
```bash
cd ../client
cp .env.example .env
# VITE_SERVER_URL should be http://localhost:3000 for local dev
```

5. **Seed Firestore with questions**
```bash
cd server
npm run seed
```

6. **Run the application**

Terminal 1 (Server):
```bash
cd server
npm run dev
```

Terminal 2 (Client):
```bash
cd client
npm run dev
```

7. **Access the app**
- Host view: http://localhost:5173/host
- Player view: http://localhost:5173/player

## Production Deployment 🚀

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment instructions to Google Cloud Platform.

### Quick Deploy

1. **Setup GCP Project**
```bash
# Set project ID
export PROJECT_ID=tv-game-app

# Enable required APIs
gcloud services enable \
  cloudbuild.googleapis.com \
  run.googleapis.com \
  firestore.googleapis.com \
  secretmanager.googleapis.com
```

2. **Deploy Server to Cloud Run**
```bash
cd server
gcloud run deploy tv-game-server \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

3. **Deploy Client to Firebase Hosting**
```bash
cd client
npm run build
firebase deploy --only hosting
```

## Game Flow 🎮

1. **Host Setup**
   - Host opens `/host` on TV/large display
   - Creates a new game
   - QR code and join code displayed

2. **Players Join**
   - Players scan QR code or enter join code at `/player`
   - Enter username and select team (Red/Blue)
   - Wait in lobby

3. **Category Voting**
   - Host starts the game
   - All players vote for question category (10 seconds)
   - Category with most votes wins (random tiebreaker)

4. **Gameplay**
   - 10 questions from selected category
   - 15 seconds per question
   - Players submit answers from mobile devices
   - Auto-advance when all players answer
   - Real-time score updates on host display

5. **End Game**
   - Final scores and statistics shown
   - Option to play again with same players
   - Questions automatically excluded from next round

## Question Categories 📚

- 🧠 **General Knowledge**: Broad topics and trivia
- 🌍 **Geography**: Countries, capitals, landmarks
- ⚽ **Football**: Soccer trivia and history
- 🔢 **Math**: Quick calculations and logic

Each category contains 200+ questions with:
- English and Arabic translations
- Multiple choice options (4 choices)
- Difficulty variations

## Environment Variables 📝

### Server
```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
PORT=8080
NODE_ENV=production
CLIENT_URL=https://your-app.web.app
```

### Client
```env
VITE_SERVER_URL=https://your-cloud-run-url
```

## Development Scripts 📜

### Server
```bash
npm start          # Start production server
npm run dev        # Start with nodemon (auto-reload)
npm run seed       # Seed Firestore with questions
```

### Client
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Project Structure 📁

```
tv-game-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/        # Route pages (Host, Player, Landing)
│   │   ├── assets/       # Images, icons
│   │   ├── i18n.js       # Internationalization config
│   │   ├── socket.js     # Socket.io client setup
│   │   └── App.jsx       # Main app component
│   ├── public/           # Static assets
│   └── package.json
│
├── server/                # Node.js backend
│   ├── index.js          # Main server & Socket.io handlers
│   ├── gameStore.js      # In-memory game state
│   ├── questions.js      # Legacy local questions (for seeding)
│   ├── firestoreQuestions.js  # Firestore question queries
│   ├── firebaseAdmin.js  # Firebase Admin SDK setup
│   ├── Dockerfile        # Container configuration
│   └── package.json
│
├── scripts/              # Utility scripts
│   └── seedFirestore.js  # Database seeding script
│
├── .github/
│   └── workflows/
│       └── deploy.yml    # CI/CD pipeline
│
├── firebase.json         # Firebase configuration
├── firestore.rules       # Firestore security rules
├── firestore.indexes.json # Firestore indexes
├── DEPLOYMENT.md         # Deployment guide
└── README.md            # This file
```

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting 🔧

### Common Issues

**"Game not found" error**
- Ensure server is running
- Check that join code is correct (4 uppercase letters)
- Verify WebSocket connection in browser console

**Timer not counting down**
- Clear browser cache
- Check server logs for timer initialization
- Verify Socket.io connection is active

**Questions not loading**
- Confirm Firestore has been seeded (`npm run seed`)
- Check Firebase credentials in server `.env`
- Review server logs for Firestore errors

**Language not switching**
- Ensure i18next is properly initialized
- Check browser console for translation errors
- Verify language files in `client/src/i18n.js`

## Performance Optimization ⚡

- GPU-accelerated animations for TV displays
- Efficient WebSocket event handling
- Firestore query optimization with indexes
- Client-side caching of static resources
- Lazy loading of question images

## Security 🔒

- Firestore rules: Questions are read-only for clients
- CORS configured for production domains
- Environment variables for sensitive data
- Secret Manager for production credentials
- No client-side database write access

## License 📄

MIT License - See LICENSE file for details

## Acknowledgments 🙏

Built with ❤️ using modern web technologies and Google Cloud Platform.

---

**Questions or issues?** Open an issue on GitHub or contact the development team.
