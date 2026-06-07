# Dhvani Desai — Portfolio

**Full Stack Developer | Python Developer | AI & NLP Enthusiast**

Premium dark-mode developer portfolio built with React + Vite + Tailwind CSS + Framer Motion + Three.js.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion + GSAP |
| 3D / WebGL | React Three Fiber + Three.js |
| Icons | React Icons |
| Forms | EmailJS (optional) |
| Deployment | Vercel |

---

## Features

- ✦ Premium dark mode (with light mode toggle)
- ✦ Three.js animated particle background
- ✦ Framer Motion page & section animations
- ✦ Animated typing effect (react-type-animation)
- ✦ Scroll progress indicator
- ✦ Loading screen
- ✦ Glassmorphism design system
- ✦ Fully responsive (mobile first)
- ✦ SEO optimized (meta, OG, Twitter Card, JSON-LD)
- ✦ Accessible (ARIA labels, semantic HTML)
- ✦ Code-split Three.js for performance

---

## Project Structure

```
dhvani-portfolio/
├── public/
│   ├── favicon.svg       ← Add your favicon here
│   └── resume.pdf        ← Add your resume PDF here
├── src/
│   ├── components/
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SceneBackground.jsx   ← Three.js scene
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx         ← also exports Certifications
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolio.js  ← ⭐ All your content lives here
│   ├── hooks/
│   │   ├── useTheme.js
│   │   └── useScrollProgress.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── vercel.json
```

---

## Quick Start (Local Dev)

```bash
# 1. Clone / download this project
cd dhvani-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → opens at http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```

---

## Customization

### Update your info
Edit **`src/data/portfolio.js`** — this is the single source of truth for all content:
- Personal details (email, phone, LinkedIn, GitHub, WhatsApp)
- Skills list
- Work experience
- Projects (title, description, tech stack, live demo URL, GitHub URL)
- Education
- Certifications

### Add Resume PDF
Place `resume.pdf` in the `public/` folder, then update the Resume button in `Hero.jsx`:
```jsx
// Hero.jsx — find and replace the onClick handler
<a href="/resume.pdf" download className="btn-outline">
  <span>↓</span> Resume
</a>
```

### Add project links
In `src/data/portfolio.js`, update each project's `demo` and `github` fields with real URLs.

### Enable Contact Form (EmailJS)
1. Sign up at https://emailjs.com (free tier: 200 emails/month)
2. Get your `serviceId`, `templateId`, `publicKey`
3. In `Contact.jsx`, replace the `handleSubmit` mock with:
```js
import emailjs from '@emailjs/browser'

const handleSubmit = async (e) => {
  e.preventDefault()
  setSending(true)
  try {
    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY')
    setSent(true)
  } catch (err) {
    console.error(err)
  }
  setSending(false)
}
```

---

## Deploy to Vercel (Recommended)

### Option A — Vercel CLI
```bash
npm install -g vercel
vercel login
vercel          # follow prompts → auto-detects Vite
```

### Option B — Vercel Dashboard (easiest)
1. Push code to GitHub (or GitLab / Bitbucket)
2. Go to https://vercel.com/new
3. Import your repository
4. Vercel auto-detects Vite — just click **Deploy**
5. Your site goes live at `https://dhvanidesai.vercel.app` (or custom domain)

### Option C — Static hosting (Netlify / GitHub Pages)
```bash
npm run build
# Upload /dist folder to Netlify drag-and-drop
# or use: netlify deploy --dir=dist --prod
```

---

## Performance Tips

- Three.js background is code-split via `React.lazy()` — loads after main content
- All sections use `useInView` for lazy animation triggering
- Images should be WebP, served via CDN
- Run `npm run build` and check bundle size with `npx vite-bundle-visualizer`

---

## SEO Checklist

- [x] Title + meta description in `index.html`
- [x] Open Graph tags
- [x] Twitter Card meta
- [x] JSON-LD structured data (Person schema)
- [x] Canonical URL
- [ ] Update URLs in `index.html` to your actual domain
- [ ] Add sitemap.xml (Vercel auto-generates, or use `vite-plugin-sitemap`)
- [ ] Add Google Search Console verification

---

## License
MIT — free to use and adapt for your own portfolio.
