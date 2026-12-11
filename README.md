# SootSilai — GitHub Launch Version (Owner-Only Editing)

## Launch from GitHub in 10 minutes
### 1. Create a PRIVATE repo (so no one else can edit)
- github.com → New repository → Name: `sootsilai` → **PRIVATE** (important — only you can edit)
- Do NOT add collaborators. Settings → Collaborators: only you.
- Upload all files from this ZIP (or git push).

### 2. Turn on GitHub Pages
- Repo → Settings → Pages → Source: **GitHub Actions** (workflow .github/workflows/pages.yml included) OR Deploy from branch: main / root
- Site: https://<your-github-username>.github.io/sootsilai/
- Wait 1-2 min, hard refresh.

### 3. Add your own domain (optional, later)
- Buy sootsilai.in / .com → Repo → Settings → Pages → Custom domain → add DNS CNAME to <username>.github.io → Enforce HTTPS.

### 4. Change Admin passcode FIRST
- Site → ☰ → Admin → passcode SOOT-2026
- Admin → Overview → Change Passcode → ALSO change ADMIN_PASSCODE / demo passcode in app.js, commit + push.
- Never share passcode, never make repo Public if passcode is in code.

## How YOU edit (no one else can)
All editing is behind Admin passcode. Public visitors see NO edit buttons.
- **Products** — Upload New Product: name, price, category, fabric, upload photo. Edit: same Product ID. Delete button.
  Upload = saved in YOUR browser. For permanent for ALL visitors: add image file to assets/ in GitHub (e.g. assets/kurta-new.jpg) + use that path, commit.
- **Add Images** — Kurta / Fabric / Model / Feedback
- **Offers & Sales + Announcement** — Create offer, discount, code, AND Save Announcement at top.
- **Site Editor** — Hero, fonts, colours, footer.
- **Overview → Change Passcode** — owner only.
- Enquiries / Orders / Measurements / Store Credit — update status, mark balance received.

### Permanent vs browser-only
GitHub Pages is static (no server/DB). Admin edits in YOUR browser save in that browser instantly. To make permanent for everyone: also edit source in GitHub (app.js PRODUCTS / SITE, assets/) → Commit → Pages redeploys ~1 min. For cross-device synced admin, need backend + DB — see server/README.md.

## Backend / Payments
- NO backend in ZIP. Checkout is PROTOTYPE — no real money moves.
- Real UPI Day 1: Razorpay — server/README.md. Create order server-side, verify signature, webhook. Test Mode first. Advance = order for advance only, balance via Payment Link before dispatch.
- Before real orders: real login, DB, Privacy/Terms/Shipping/Returns legally reviewed.

## Files
- index.html, styles.css, app.js, assets/logo.jpg (exact logo), assets/kurta-*.webp, hero, sherwani, model
- .github/workflows/pages.yml
