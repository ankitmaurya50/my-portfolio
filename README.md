# Freelance Developer Portfolio (`my-portfolio`)

A modern, high-converting freelance portfolio covering **Full-Stack Web Apps**, **Frontend & UI/UX Engineering**, **Landing Pages**, and **MERN / Backend APIs** — complete with **Dark & Light themes**, interactive **Three.js 3D hero**, filterable **Case-Study Modal**, validated **Inquiry Form** (`react-hook-form` + `zod`), direct **WhatsApp & Email** CTAs, SEO metadata, and **Vercel-ready** configuration.

## 1. Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 2. Personalize Your Details (2 Minutes)

Open **`src/data/portfolioData.js`** and update:
- `PROFILE` — add your real GitHub and LinkedIn URLs (`helloankitdevloper@gmail.com` and `+91 81125 85846` are already set).
- `PROJECTS` — your 5 Desktop projects (`RelazionExpo`, `HostingPro`, `Import & Export Website`, `Evently Ticket UI`, `FickleFlight`) are already added; add live demo / GitHub URLs and optional screenshots (`image: '/projects/shot.png'`) whenever ready.

Also update your live domain inside:
- `public/robots.txt`
- `public/sitemap.xml`

## 3. Optional: Direct Email Inbox Form (Web3Forms)

Even without an API key, submitting the form works immediately via **pre-filled WhatsApp** and **Open in Email App**.  
To receive form submissions straight in your email inbox:
1. Create a free access key at https://web3forms.com/
2. Copy `.env.example` to `.env` locally and paste:
   ```env
   VITE_WEB3FORMS_KEY=your_access_key_here
   ```
3. Add the same `VITE_WEB3FORMS_KEY` in **Vercel → Project Settings → Environment Variables**.

## 4. How to Deploy Live on Vercel (Recommended: GitHub Method)

### Step A — Push your project to GitHub
```bash
git init
git add .
git commit -m "feat: freelance developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Step B — Deploy on Vercel
1. Go to https://vercel.com and sign in with **GitHub**.
2. Click **Add New… → Project**.
3. Import your portfolio repository.
4. Vercel automatically detects **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. *(Optional)* Add `VITE_WEB3FORMS_KEY` under **Environment Variables**.
6. Click **Deploy** — in ~30–60 seconds your site will be live on a free `https://...vercel.app` URL with SSL!

### Step C — Custom Domain (Optional)
In Vercel → **Project Settings → Domains**, add your own domain (e.g. `ankitdev.in`) and follow the DNS records shown. Every future `git push` automatically redeploys your site.

`vercel.json` is already included with SPA routing rewrites, security headers, and immutable caching for built assets.
