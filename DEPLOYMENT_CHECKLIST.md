# Deployment Checklist ✅

Use this checklist to ensure successful deployment to GCP/Firebase.

## Pre-Deployment

### Local Development
- [ ] Server runs locally without errors (`npm run dev` in server/)
- [ ] Client runs locally without errors (`npm run dev` in client/)
- [ ] Game flow works end-to-end (create → join → vote → play → end)
- [ ] Both languages work (English/Arabic)
- [ ] Timer counts down correctly
- [ ] Questions load from local data

### Code Quality
- [ ] No errors in VS Code
- [ ] All dependencies installed
- [ ] .gitignore configured correctly
- [ ] Environment variables documented

## Firebase Setup

### Firebase Console
- [ ] Firebase project created
- [ ] Firestore database enabled (Native mode)
- [ ] Firebase CLI installed (`npm install -g firebase-tools`)
- [ ] Logged into Firebase CLI (`firebase login`)
- [ ] Firebase initialized in project (`firebase init`)

### Service Account
- [ ] Service account created in GCP
- [ ] Service account key downloaded (firebase-key.json)
- [ ] Key file NOT committed to git
- [ ] Firestore permissions granted to service account

### Firestore
- [ ] Questions seeded to Firestore (`npm run seed`)
- [ ] Verified questions in Firebase Console
- [ ] Firestore rules deployed
- [ ] Firestore indexes created

## GCP Setup

### Project Configuration
- [ ] GCP project created (or using Firebase project)
- [ ] Billing enabled
- [ ] Project ID noted: `_________________`
- [ ] Required APIs enabled:
  - [ ] Cloud Build API
  - [ ] Cloud Run API
  - [ ] Firestore API
  - [ ] Secret Manager API

### Authentication
- [ ] gcloud CLI installed
- [ ] Logged into gcloud (`gcloud auth login`)
- [ ] Project set (`gcloud config set project PROJECT_ID`)

### Secret Manager
- [ ] `firebase-private-key` secret created
- [ ] `firebase-client-email` secret created
- [ ] Cloud Run service account has access to secrets

## Server Deployment

### Docker
- [ ] Dockerfile exists in server/
- [ ] .dockerignore configured
- [ ] Docker build tested locally (optional)

### Cloud Run
- [ ] Server deployed to Cloud Run
- [ ] Deployment successful (no errors)
- [ ] Service URL noted: `_________________`
- [ ] Service is publicly accessible
- [ ] Environment variables set:
  - [ ] FIREBASE_PROJECT_ID
  - [ ] NODE_ENV=production
  - [ ] CLIENT_URL
- [ ] Secrets mounted:
  - [ ] firebase-private-key
  - [ ] firebase-client-email
- [ ] Health check endpoint works (`/health`)

### Testing Server
- [ ] Can access server URL in browser
- [ ] Health check returns 200 OK
- [ ] Root endpoint returns JSON
- [ ] CORS headers present in response

## Client Deployment

### Build Configuration
- [ ] VITE_SERVER_URL set to Cloud Run URL
- [ ] Client builds without errors (`npm run build`)
- [ ] dist/ folder created
- [ ] Build size is reasonable (<5MB)

### Firebase Hosting
- [ ] firebase.json configured correctly
- [ ] Hosting deployed (`firebase deploy --only hosting`)
- [ ] Deployment successful
- [ ] App URL noted: `_________________`

### Testing Client
- [ ] Can access app in browser
- [ ] Host page loads
- [ ] Player page loads
- [ ] QR code generates correctly
- [ ] Socket connects to server (check browser console)

## End-to-End Testing

### Functionality
- [ ] Can create a game from host page
- [ ] Join code displays correctly
- [ ] QR code works on mobile
- [ ] Players can join from mobile
- [ ] Language switches on host propagate to players
- [ ] Category voting works
- [ ] Questions load from Firestore
- [ ] Timer counts down
- [ ] Auto-advance works when all players answer
- [ ] Scores calculate correctly
- [ ] Game ends properly
- [ ] Play Again works

### Cross-Device
- [ ] Tested on actual TV/large display
- [ ] Tested on iOS mobile
- [ ] Tested on Android mobile
- [ ] No scrolling required on TV
- [ ] Mobile controls are responsive
- [ ] All text is readable

### Languages
- [ ] English questions display correctly
- [ ] Arabic questions display correctly
- [ ] RTL layout works for Arabic
- [ ] Language switch is instant
- [ ] All UI elements translated

### Performance
- [ ] Questions load quickly (<1s)
- [ ] Socket updates are instant
- [ ] No lag on timer countdown
- [ ] Smooth animations on TV
- [ ] No memory leaks (test multiple rounds)

## CI/CD (Optional)

### GitHub Actions
- [ ] Workflow file exists (`.github/workflows/deploy.yml`)
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] GitHub Secrets configured:
  - [ ] GCP_SA_KEY
  - [ ] FIREBASE_SERVICE_ACCOUNT
  - [ ] GCP_PROJECT_NUMBER
- [ ] First workflow run successful
- [ ] Automatic deployment works on push

## Security

### Firestore Rules
- [ ] Questions collection is read-only for clients
- [ ] No write access from client side
- [ ] Rules deployed and active

### CORS
- [ ] CORS configured for production domain
- [ ] No "Access-Control-Allow-Origin" errors in console

### Secrets
- [ ] No secrets in source code
- [ ] .env files in .gitignore
- [ ] Service account keys not committed
- [ ] Secrets in Secret Manager only

## Documentation

### Code Documentation
- [ ] README.md updated with deployment info
- [ ] DEPLOYMENT.md completed
- [ ] QUICKSTART.md available
- [ ] QUESTIONS_GUIDE.md created
- [ ] Environment variables documented

### Internal Documentation
- [ ] Team knows how to deploy
- [ ] Service URLs documented
- [ ] GCP project ID documented
- [ ] Firebase project ID documented

## Monitoring & Maintenance

### Logging
- [ ] Can view Cloud Run logs
- [ ] Can view Firebase Hosting logs
- [ ] Error monitoring setup (optional)
- [ ] Analytics configured (optional)

### Backups
- [ ] Firestore export configured (optional)
- [ ] Source code in version control
- [ ] Service account keys backed up securely

### Alerts (Optional)
- [ ] Cloud Run error rate alerts
- [ ] Firestore quota alerts
- [ ] Budget alerts configured

## Post-Deployment Tasks

### Questions
- [ ] Plan to add 200 questions per category
- [ ] Question generation strategy decided
- [ ] Translation process established
- [ ] Quality review process defined

### Improvements
- [ ] User feedback collected
- [ ] Analytics reviewed
- [ ] Performance optimized
- [ ] Bug fixes prioritized

### Marketing (Optional)
- [ ] Custom domain configured
- [ ] SSL certificate valid
- [ ] App listed/shared
- [ ] Demo video created

## Rollback Plan

### If Deployment Fails
- [ ] Know how to view logs (`gcloud run services logs read`)
- [ ] Can rollback Cloud Run (`gcloud run services update-traffic`)
- [ ] Can rollback Firebase Hosting (`firebase hosting:rollback`)
- [ ] Local development still works

### Emergency Contacts
- [ ] GCP support plan (if applicable)
- [ ] Firebase support contact
- [ ] Development team contact info

## Cost Management

### Budget
- [ ] Estimated monthly cost calculated: `$_______`
- [ ] Budget alerts configured
- [ ] Billing account has valid payment method
- [ ] Cost breakdown understood

### Optimization
- [ ] Cloud Run min instances = 0 (for low cost)
- [ ] Firestore queries optimized
- [ ] Client assets optimized (images, bundle size)
- [ ] CDN enabled (Firebase Hosting auto)

## Success Criteria

### Technical
- [ ] 99.9% uptime (check Cloud Run metrics)
- [ ] Response time < 500ms average
- [ ] No critical errors in logs
- [ ] Socket connections stable

### User Experience
- [ ] Game loads in < 3 seconds
- [ ] No player disconnections
- [ ] Smooth gameplay
- [ ] Positive user feedback

## Final Verification

- [ ] All checklist items completed
- [ ] Production URL tested: `_________________`
- [ ] Team notified of deployment
- [ ] Documentation updated
- [ ] Ready for users! 🎉

---

## Notes & Issues

Use this section to track any issues encountered during deployment:

```
Date: _______________
Issue: _______________
Resolution: _______________

Date: _______________
Issue: _______________
Resolution: _______________
```

## Deployment Sign-Off

- [ ] Deployment completed by: `_______________`
- [ ] Date: `_______________`
- [ ] Reviewed by: `_______________`
- [ ] Status: ✅ Production Ready

---

**Congratulations on your successful deployment!** 🚀
