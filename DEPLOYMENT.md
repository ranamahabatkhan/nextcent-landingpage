Deployment steps for Vercel

Checklist
- Ensure your project is in a Git repo with the `landing-app` folder as the project root (or push the `landing-app` folder to GitHub as its own repo).
- Have a Vercel account and the Vercel CLI (optional) installed.

Option A — Deploy via Git (recommended)
1. Initialize git and push to GitHub (if you haven't already):

```powershell
Set-Location -Path 'C:\Users\User\Desktop\New folder (8)\landing-app'
git init
git add .
git commit -m "Initial landing-app commit"
git branch -M main
# Create a new GitHub repo then:
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Go to https://vercel.com, login, and pick "Import Project" → GitHub → select your repo → Deploy (Vercel will auto-detect Vite and run `npm run build`).

Option B — Deploy with Vercel CLI
1. Install the Vercel CLI if not installed:

```powershell
npm i -g vercel
```

2. From the project folder run:

```powershell
Set-Location -Path 'C:\Users\User\Desktop\New folder (8)\landing-app'
vercel login
vercel --prod
```

Notes
- `vercel.json` is included to ensure static builds use the `dist` folder and SPA rewrites to `index.html`.
- If you have environment variables, add them in the Vercel dashboard under Settings → Environment Variables.
