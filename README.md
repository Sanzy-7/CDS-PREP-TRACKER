# CDS Prep Tracker (created by Sanzy)

## Deploy (free)
1. On github.com create a public repository, e.g. `cds-app`.
2. Unzip, then "Add file > Upload files" and drag in everything inside the cds-app folder.
3. Check that `.github/workflows/deploy.yml` is there. If not, "Add file > Create new file", name it exactly that, and paste the contents.
4. Settings > Pages > Source: GitHub Actions.
5. Actions tab > "Deploy and update news" > Run workflow. Your link: https://YOURNAME.github.io/cds-app/

## Install on phone
Android: open the link in Chrome > menu > Install app. iPhone: Safari > Share > Add to Home Screen.

## Login, leaderboard, member list (Firebase)
1. console.firebase.google.com > new project > add a Web app > copy the config.
2. Paste it into `FIREBASE=` in index.html and set `ADMIN=` to your email.
3. Authentication > enable Email/Password and Google (Phone needs a billing plan).
4. Authentication > Settings > Authorized domains > add YOURNAME.github.io
5. Create Firestore, then paste firestore.rules (with your email) into Rules and publish.

## Amy, the AI chat (paid API)
1. Get a key at console.anthropic.com and set a spending limit.
2. Create a Cloudflare Worker and paste worker.js.
3. Add secrets ANTHROPIC_API_KEY and FIREBASE_WEB_KEY (the apiKey from your Firebase config), and variable SITE = https://YOURNAME.github.io
4. Put the Worker URL in `AI_URL=` in index.html. Users must be logged in to chat.
