# Deployment Guide - TV Game App

This guide walks you through deploying the TV Game App to Google Cloud Platform using Firebase Hosting (client) and Cloud Run (server).

## Prerequisites

1. Google Cloud Platform account
2. Firebase project created
3. Node.js 18+ installed
4. Firebase CLI installed: `npm install -g firebase-tools`
5. gcloud CLI installed

## Initial Setup

### 1. Create Firebase Project

```bash
# Login to Firebase
firebase login

# Initialize Firebase in the project
firebase init

# Select:
# - Firestore: Configure rules and indexes files
# - Hosting: Configure files for Firebase Hosting
# - Use existing project or create new one
```

### 2. Enable Required GCP APIs

```bash
# Set your project ID
export PROJECT_ID=tv-game-app

# Enable APIs
gcloud services enable \
  cloudbuild.googleapis.com \
  run.googleapis.com \
  firestore.googleapis.com \
  secretmanager.googleapis.com
```

### 3. Create Service Account for Firebase Admin

```bash
# Create service account
gcloud iam service-accounts create firebase-admin \
  --display-name="Firebase Admin SDK"

# Grant Firestore permissions
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:firebase-admin@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/datastore.user"

# Create and download key
gcloud iam service-accounts keys create firebase-key.json \
  --iam-account=firebase-admin@$PROJECT_ID.iam.gserviceaccount.com
```

### 4. Store Secrets in Secret Manager

```bash
# Extract values from firebase-key.json
PRIVATE_KEY=$(cat firebase-key.json | jq -r '.private_key')
CLIENT_EMAIL=$(cat firebase-key.json | jq -r '.client_email')

# Create secrets
echo -n "$PRIVATE_KEY" | gcloud secrets create firebase-private-key --data-file=-
echo -n "$CLIENT_EMAIL" | gcloud secrets create firebase-client-email --data-file=-

# Grant Cloud Run access to secrets
gcloud secrets add-iam-policy-binding firebase-private-key \
  --member="serviceAccount:$(gcloud projects describe $PROJECT_ID --format='value(projectNumber)')-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"

gcloud secrets add-iam-policy-binding firebase-client-email \
  --member="serviceAccount:$(gcloud projects describe $PROJECT_ID --format='value(projectNumber)')-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

### 5. Seed Firestore Database

```bash
# Install server dependencies
cd server
npm install
npm install --save-dev dotenv

# Create .env file with Firebase credentials
cat > .env << EOF
FIREBASE_PROJECT_ID=$PROJECT_ID
FIREBASE_PRIVATE_KEY="$(cat ../firebase-key.json | jq -r '.private_key')"
FIREBASE_CLIENT_EMAIL="$(cat ../firebase-key.json | jq -r '.client_email')"
EOF

# Run seeding script
cd ..
node scripts/seedFirestore.js
```

## Manual Deployment

### Deploy Server to Cloud Run

```bash
cd server

# Build Docker image
docker build -t gcr.io/$PROJECT_ID/tv-game-server .

# Push to Container Registry
docker push gcr.io/$PROJECT_ID/tv-game-server

# Deploy to Cloud Run
gcloud run deploy tv-game-server \
  --image gcr.io/$PROJECT_ID/tv-game-server \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="FIREBASE_PROJECT_ID=$PROJECT_ID,NODE_ENV=production,CLIENT_URL=https://$PROJECT_ID.web.app" \
  --set-secrets="FIREBASE_PRIVATE_KEY=firebase-private-key:latest,FIREBASE_CLIENT_EMAIL=firebase-client-email:latest" \
  --memory 512Mi \
  --cpu 1 \
  --timeout 300 \
  --concurrency 80 \
  --port 8080

# Get the server URL
SERVER_URL=$(gcloud run services describe tv-game-server --region us-central1 --format='value(status.url)')
echo "Server URL: $SERVER_URL"
```

### Deploy Client to Firebase Hosting

```bash
cd ../client

# Install dependencies
npm install

# Build with production server URL
VITE_SERVER_URL=$SERVER_URL npm run build

# Deploy to Firebase Hosting
firebase deploy --only hosting
```

## GitHub Actions CI/CD Setup

### 1. Get Required Credentials

```bash
# Get GCP project number
gcloud projects describe $PROJECT_ID --format='value(projectNumber)'

# Create service account for GitHub Actions
gcloud iam service-accounts create github-actions \
  --display-name="GitHub Actions"

# Grant necessary roles
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:github-actions@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/run.admin"

gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:github-actions@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/storage.admin"

gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:github-actions@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/iam.serviceAccountUser"

# Create key for GitHub Actions
gcloud iam service-accounts keys create github-actions-key.json \
  --iam-account=github-actions@$PROJECT_ID.iam.gserviceaccount.com

# Get Firebase service account for hosting
firebase init hosting:github
```

### 2. Add GitHub Secrets

Add these secrets to your GitHub repository (Settings → Secrets and variables → Actions):

- `GCP_SA_KEY`: Contents of `github-actions-key.json`
- `FIREBASE_SERVICE_ACCOUNT`: Generated by `firebase init hosting:github`
- `GCP_PROJECT_NUMBER`: Your GCP project number

### 3. Push to Trigger Deployment

```bash
git add .
git commit -m "Setup deployment pipeline"
git push origin main
```

## Environment Variables

### Server (.env)
```
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email
PORT=8080
NODE_ENV=production
CLIENT_URL=https://your-project-id.web.app
```

### Client (build-time)
```
VITE_SERVER_URL=https://your-cloud-run-url
```

## Monitoring and Logs

```bash
# View Cloud Run logs
gcloud run services logs read tv-game-server --region us-central1

# View Firestore usage
gcloud firestore operations list

# Check Firebase Hosting
firebase hosting:channel:list
```

## Rollback

```bash
# Rollback Cloud Run
gcloud run services update-traffic tv-game-server \
  --to-revisions=REVISION_NAME=100 \
  --region us-central1

# Rollback Firebase Hosting
firebase hosting:rollback
```

## Costs Estimation

- **Firestore**: ~$0.36/day for 200K reads (free tier: 50K reads/day)
- **Cloud Run**: ~$5/month for low traffic (free tier: 2M requests/month)
- **Firebase Hosting**: Free for <10GB bandwidth/month
- **Cloud Storage**: ~$0.02/GB/month for Docker images

## Security Checklist

- ✅ Firestore rules allow only read access to questions
- ✅ Secrets stored in Secret Manager (not in code)
- ✅ CORS configured for production client URL
- ✅ Cloud Run requires authentication for admin endpoints
- ✅ Environment variables separated for dev/prod

## Troubleshooting

### Firestore connection issues
```bash
# Check service account permissions
gcloud projects get-iam-policy $PROJECT_ID \
  --flatten="bindings[].members" \
  --filter="bindings.members:serviceAccount:firebase-admin@*"
```

### Cloud Run deployment fails
```bash
# Check logs
gcloud run services logs read tv-game-server --region us-central1 --limit 50

# Test locally with Docker
docker run -p 8080:8080 -e PORT=8080 gcr.io/$PROJECT_ID/tv-game-server
```

### Firebase Hosting issues
```bash
# Test build locally
cd client
npm run build
npx serve dist
```

## Next Steps

1. **Custom Domain**: Configure custom domain in Firebase Hosting settings
2. **Monitoring**: Set up Cloud Monitoring alerts for errors
3. **Backup**: Enable Firestore exports to Cloud Storage
4. **Scaling**: Configure Cloud Run autoscaling parameters
5. **Questions**: Add 200 questions per category using admin script
