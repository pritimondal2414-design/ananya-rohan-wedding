# Ananya & Rohan — শুভ বিবাহ (Wedding Website)

A royal interactive Indian & Bengali wedding invitation website designed with Deep Maroon (`#641C28`), Burgundy (`#7B2638`), Warm Ivory (`#FFF9F0`), and Muted Gold (`#C8A66A`). Built with zero-build HTML5, CSS3, and vanilla JavaScript so it deploys directly on Vercel or GitHub Pages.

## Project Structure

- `index.html` — Split palace doors entrance, unrolling royal parchment scroll, hero, sticky scrollytelling + timeline, couple profiles, 5 wedding events, countdown, photo gallery + lightbox, family patrika, venue map, and RSVP.
- `css/styles.css` — Luxury editorial styling, responsive layout, Bengali motifs, and animations.
- `js/wedding-data.js` — **Single source of truth** for names, dates, story chapters, events, gallery photos, family details, audio, and RSVP settings.
- `js/main.js` — GSAP door-opening & scroll-unroll animations, `.ics` calendar export, countdown, lightbox, music controller, and RSVP validation.
- `vercel.json` — Static site caching & clean URLs configuration for Vercel.

## Customizing Your Wedding Details

1. **Edit Text, Dates, Events & Family Names**: Update `window.WEDDING_DATA` in `js/wedding-data.js`.
2. **Replace Photographs**: Swap any `.jpg` file inside `assets/images/`.
3. **Connect RSVP Form**: Set `rsvp.submitEndpoint` in `js/wedding-data.js` to a Formspree or Google Apps Script webhook URL, and update `rsvp.whatsappNumber` for WhatsApp RSVP sharing.

## Deploying to GitHub & Vercel

### Option A: Using Git CLI
1. Install Git for Windows (`https://git-scm.com/download/win`) if not already installed.
2. Create an empty repository on GitHub (e.g., `ananya-rohan-wedding`).
3. Run inside this project folder:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: Royal Bengali wedding website"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
   git push -u origin main
   ```
4. In [Vercel](https://vercel.com/new), click **Add New → Project**, import your GitHub repository, keep **Framework Preset: Other** (and leave Build Command / Output Directory blank), and click **Deploy**.

### Option B: Without Installing Git (GitHub Web Upload)
1. Create a new repository on GitHub.
2. Click **uploading an existing file** and drag all files/folders from `shubho-bibaho-wedding` (`index.html`, `vercel.json`, `css/`, `js/`, `assets/`, `README.md`).
3. Commit to `main`, then import the repository in Vercel as **Framework Preset: Other** and click **Deploy**.
