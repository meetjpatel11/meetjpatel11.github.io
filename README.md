# Unity Game Developer Portfolio

A clean, dark-mode personal portfolio built with **Vite + React + Tailwind CSS** for a Unity Game Developer, configured for zero-config static deployment on **GitHub Pages** (`<username>.github.io`).

---

## 1. Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Create production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## 2. Customizing Your Content

All personal information, bio, Unity skills, game projects, timeline entries, and social links live in a single data file:

- [`src/data/portfolioData.js`](src/data/portfolioData.js)

Search for `[YOUR_...]` placeholders (such as `[YOUR_NAME]`, `[YOUR_EMAIL]`, `[YOUR_GITHUB_URL]`, `[YOUR_PLAY_STORE_URL]`, etc.) and replace them with your real details.

### Adding Project Thumbnails / Gameplay GIFs
1. Place screenshots or `.gif` / `.webp` previews inside `public/images/` (e.g., `public/images/aetherblade.gif`).
2. Set `thumbnailUrl: './images/aetherblade.gif'` on the matching entry in `src/data/portfolioData.js`.
3. Update `resumeUrl` in `profileData` (e.g., place your PDF at `public/resume.pdf` and set `resumeUrl: './resume.pdf'`).

---

## 3. Deploying to GitHub Pages (`<username>.github.io`)

### Step 1: Create the GitHub Repository
Create a new public repository on GitHub named **`<your-github-username>.github.io`** (do not initialize it with a README or license if you already have local files).

### Step 2: Initialize Git & Push to `main`
Run these commands inside the project folder:

```bash
git init
git add .
git commit -m "Initial Unity developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
git push -u origin main
```

### Step 3: Enable GitHub Pages via GitHub Actions
1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Every push to `main` will automatically trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), build `dist/`, and publish your site to `https://<your-github-username>.github.io/`.

> **Note:** `vite.config.js` sets `base: './'`, so if you ever deploy to a project repository (`<username>.github.io/<repo-name>/`) instead of a root user site, relative assets will continue to load cleanly.
