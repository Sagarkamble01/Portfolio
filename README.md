# Sagar Laxman Kamble — Freelance Developer Portfolio

A fast, accessible, luxury gold editorial personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. All factual content is sourced directly from Sagar Laxman Kamble's resume (`src/data/portfolio.js`), styled in a restrained light-only palette of pearl white (`#FBF8F3`), ivory (`#F4EEE3`), champagne-beige (`#EADFCB`), warm sand (`#DCCFB8`), brushed antique gold (`#B8913A` / `#9A7424` / `#D9BC73` with metallic gradient `#8F6B1F → #D9BC73 → #B8913A → #F0DCA0 → #9A7424`), warm taupe (`#8B7765`), mocha (`#6B5444`), and deep espresso (`#3A2C25` / `#5C4A40`).

## Project Structure

```text
src/
├── assets/
│   └── hero.jpg                 # Optimised portrait used in Hero arch frame
├── components/
│   ├── AmbientEffects.jsx       # Scroll progress bar, page intro, ambient washes, cursor glow
│   ├── MotionPrimitives.jsx     # Scroll reveal, stagger grids, magnetic buttons, 3D tilt cards, counters
│   ├── Navbar.jsx               # Sticky header with active-section animated gold underline & mobile drawer
│   ├── Hero.jsx                 # Typing roles, gold availability dot, arch photo frame with gold-gradient outline, light code card
│   ├── About.jsx                # Client-focused bio & factual resume counters
│   ├── Skills.jsx               # Grouped skill cards with animated metallic gold SVG rings & level labels
│   ├── Services.jsx             # 6 freelance service cards + animated REST API request/response visual
│   ├── Projects.jsx             # Project cards + accessible Project Detail Modal
│   ├── Experience.jsx           # Animated vertical gold timeline (Internship, MCA, BSc, Certifications)
│   ├── Process.jsx              # 4-step workflow + international time-zone note
│   ├── Contact.jsx              # Validated inquiry form + Formspree integration + placeholders
│   └── Footer.jsx               # Quick links & copyright
├── data/
│   └── portfolio.js             # Single source of truth for all content & links
├── App.jsx
├── index.css                    # CSS variables, Tailwind theme tokens & frosted-glass styles
└── main.jsx
```

## 1. Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To create an optimised production bundle:

```bash
npm run build
npm run preview
```

## 2. Customise Content

Edit **`src/data/portfolio.js`** to update:
- Your LinkedIn URL (`profile.linkedinUrl`) and booking link (`profile.bookCallUrl`, e.g., Calendly or Cal.com)
- Bio paragraphs, skills, services, projects, timeline entries, and contact options
- Your portrait by replacing `src/assets/hero.jpg`

## 3. Set Up the Contact Form (Formspree)

1. Sign up for a free account at [https://formspree.io/](https://formspree.io/) and create a new form.
2. Copy your endpoint URL (e.g. `https://formspree.io/f/yourFormId`).
3. Open `src/data/portfolio.js` and paste it into `contact.formspreeEndpoint`:
   ```js
   formspreeEndpoint: 'https://formspree.io/f/yourFormId',
   ```
4. *(Optional)* If you prefer EmailJS instead, replace the `fetch(...)` call inside `src/components/Contact.jsx` with `emailjs.send(...)`.

## 4. Deploy (Vercel or Netlify)

### Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Vercel automatically detects **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Netlify
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Click **Add new site → Import an existing project** in [Netlify](https://www.netlify.com/).
3. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
