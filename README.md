# Guild Glory Hub

A free, static community dashboard for manually tracking Free Fire guild records.

## Run locally
Open `index.html` in a modern browser. No build tools are required.

## Free hosting (GitHub Pages)
1. Create a GitHub account and a new public repository.
2. Upload `index.html`, `style.css`, and `app.js` to the repository root.
3. Open **Settings → Pages**.
4. Under build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site.

## Important limitations
- This version does not connect to Garena/Free Fire and does not automatically fetch Glory.
- Add or update values manually from information visible in-game.
- Data is stored in the current browser only (localStorage); it is not shared across devices or officers.
- Do not enter Free Fire passwords, OTPs, recovery codes, or session tokens.
- The tool is an unofficial fan-made community utility and is not affiliated with Garena.
- To support shared multi-user data, add a properly secured backend such as Firebase/Supabase and officer authentication. Do not expose admin keys in front-end code.
