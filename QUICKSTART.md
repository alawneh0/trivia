# Quick Start - Deployment Guide

This is a simplified deployment guide to get you started quickly. For comprehensive details, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## Prerequisites

✅ Google Cloud account  
✅ Firebase project created  
✅ Firebase CLI installed: `npm install -g firebase-tools`  
✅ gcloud CLI installed  

## 5-Minute Local Setup

1. **Install dependencies**
```bash
cd server && npm install
cd ../client && npm install
```

2. **Setup Firebase (first time only)**
```bash
# Login to Firebase
firebase login

# Initialize Firebase in your project
firebase init
# Select: Firestore, Hosting
# Use existing project or create new one
```

3. **Configure environment variables**

Create `server/.env`:
```bash
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="your-private-key-from-firebase-console"
FIREBASE_CLIENT_EMAIL=your-service-account-email
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Create `client/.env`:
```bash
VITE_SERVER_URL=http://localhost:3000
```

4. **Seed Firestore with questions**
```bash
cd server
npm run seed
```

5. **Run locally**
```bash
# Terminal 1 - Server
cd server && npm run dev

# Terminal 2 - Client
cd client && npm run dev
```

6. **Test the app**
- Host: http://localhost:5173/host
- Player: http://localhost:5173/player

## Production Deployment

### Step 1: Setup GCP Project

```bash
# Set your project ID (change this!)
export PROJECT_ID=tv-game-app

# Enable required APIs
gcloud services enable \
  cloudbuild.googleapis.com \
  run.googleapis.com \
  firestore.googleapis.com \
  secretmanager.googleapis.com
```

### Step 2: Create Service Account & Secrets

```bash
# Create service account
gcloud iam service-accounts create firebase-admin \
  --display-name="Firebase Admin SDK"

# Grant permissions
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:firebase-admin@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/datastore.user"

# Create key
gcloud iam service-accounts keys create firebase-key.json \
  --iam-account=firebase-admin@$PROJECT_ID.iam.gserviceaccount.com

# Store in Secret Manager
echo -n "$(cat firebase-key.json | jq -r '.private_key')" | \
  gcloud secrets create firebase-private-key --data-file=-

echo -n "$(cat firebase-key.json | jq -r '.client_email')" | \
  gcloud secrets create firebase-client-email --data-file=-
```

### Step 3: Deploy Server to Cloud Run

```bash
cd server

# Build and deploy
gcloud run deploy tv-game-server \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="FIREBASE_PROJECT_ID=$PROJECT_ID,NODE_ENV=production,CLIENT_URL=https://$PROJECT_ID.web.app" \
  --set-secrets="FIREBASE_PRIVATE_KEY=firebase-private-key:latest,FIREBASE_CLIENT_EMAIL=firebase-client-email:latest"

# Save the server URL
SERVER_URL=$(gcloud run services describe tv-game-server --region us-central1 --format='value(status.url)')
echo "Server deployed to: $SERVER_URL"
```

### Step 4: Deploy Client to Firebase Hosting

```bash
cd ../client

# Build with production server URL
VITE_SERVER_URL=$SERVER_URL npm run build

# Deploy
firebase deploy --only hosting

# Your app is live!
echo "App deployed to: https://$PROJECT_ID.web.app"
```

## GitHub Actions (Optional CI/CD)

If you want automatic deployments on every push:

1. **Get required credentials**

```bash
# Create GitHub Actions service account
gcloud iam service-accounts create github-actions \
  --display-name="GitHub Actions"

# Grant permissions (run all three)
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:github-actions@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/run.admin"

gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:github-actions@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/storage.admin"

gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:github-actions@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/iam.serviceAccountUser"

# Create key
gcloud iam service-accounts keys create github-actions-key.json \
  --iam-account=github-actions@$PROJECT_ID.iam.gserviceaccount.com
```

2. **Add GitHub Secrets**

Go to your GitHub repository → Settings → Secrets → Actions:

- `GCP_SA_KEY`: Contents of `github-actions-key.json`
- `FIREBASE_SERVICE_ACCOUNT`: Run `firebase init hosting:github` and follow prompts
- `GCP_PROJECT_NUMBER`: Run `gcloud projects describe $PROJECT_ID --format='value(projectNumber)'`

3. **Push to deploy**

```bash
git add .
git commit -m "Setup deployment"
git push origin main
```

GitHub Actions will automatically deploy on every push to `main`!

## Post-Deployment

### Test Your Live App

1. **Host view**: https://your-project-id.web.app/host
2. **Player view**: https://your-project-id.web.app/player

### Monitor & Logs

```bash
# View server logs
gcloud run services logs read tv-game-server --region us-central1 --limit 50

# View Firebase Hosting
firebase hosting:channel:list

# Check Firestore
firebase firestore:indexes
```

### Add More Questions

1. Edit `server/extendedQuestions.js`
2. Add questions following the template
3. Run: `cd server && npm run seed`
4. Verify in Firebase Console → Firestore

See [QUESTIONS_GUIDE.md](./QUESTIONS_GUIDE.md) for detailed instructions.

## Troubleshooting

**"Permission denied" errors?**
```bash
# Make sure you're authenticated
gcloud auth login
firebase login
```

**Build fails?**
```bash
# Clear caches and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Questions not loading?**
```bash
# Re-run the seed script
cd server
npm run seed
```

**Socket connection fails?**
- Check CORS settings in `server/index.js`
- Verify `VITE_SERVER_URL` in client `.env`
- Check Cloud Run allows unauthenticated access

## Cost Estimate

With moderate usage (100 games/day):

- **Cloud Run**: ~$0-5/month (free tier covers most)
- **Firestore**: ~$0-2/month (free tier: 50K reads/day)
- **Firebase Hosting**: $0 (free tier: 10GB bandwidth)
- **Cloud Storage**: ~$0.50/month (Docker images)

**Total: ~$0-8/month** 🎉

## Next Steps

1. ✅ Deploy to production
2. 📝 Add 200 questions per category ([QUESTIONS_GUIDE.md](./QUESTIONS_GUIDE.md))
3. 🎨 Customize branding (logo, colors in `client/src/App.css`)
4. 📱 Test on actual TV and mobile devices
5. 📊 Add analytics (optional)
6. 🌐 Setup custom domain (optional)

## Support

- 📖 Full guide: [DEPLOYMENT.md](./DEPLOYMENT.md)
- 📋 Questions guide: [QUESTIONS_GUIDE.md](./QUESTIONS_GUIDE.md)
- 📚 Firebase docs: https://firebase.google.com/docs
- 🏃 Cloud Run docs: https://cloud.google.com/run/docs

---

**Ready to play!** 🎮📺

Your TV trivia game is now live and ready for players!
