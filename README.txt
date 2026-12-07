SCHENECTADY PATRIOTS WRESTLING — NETLIFY DEPLOYMENT BUNDLE
==========================================================

Files included:
- index.html                      (Mobile & Desktop optimized official hub)
- netlify.toml                    (Routes /api/cny-sync -> Netlify Function automatically)
- netlify/functions/cny-sync.js   (Auto-pulls Boys #0258 & Girls #0931 from CNY Wrestling every 2 hours)

Fastest Setup (With Automatic 2-Hour CNY Wrestling Sync):
1. Create a free GitHub account (github.com) -> New Repository -> click "uploading an existing file" -> drag ALL files from this unzipped folder (index.html, netlify.toml, and the netlify folder) -> Commit changes.
2. Create a free Netlify account (app.netlify.com) -> "Add new site" -> "Import an existing project" -> GitHub -> pick your repository -> click "Deploy site".
3. Done! Your site and automatic 2-hour CNY Wrestling sync are BOTH live automatically.
