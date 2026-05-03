# 🚀 Arun Chauhan — React.js Portfolio

A production-ready personal portfolio built entirely in **React.js** with CSS Modules.

---

## 📁 Project Structure

```
arun-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx + Navbar.css
│   │   └── Footer.jsx + Footer.css
│   ├── sections/
│   │   ├── Hero.jsx + Hero.css
│   │   ├── About.jsx + About.css
│   │   ├── Expertise.jsx + Expertise.css
│   │   ├── Work.jsx + Work.css
│   │   └── Contact.jsx + Contact.css
│   ├── hooks/
│   │   ├── useFadeIn.js        ← scroll-triggered fade animations
│   │   └── useActiveSection.js ← active nav link tracker
│   ├── data.js                 ← ALL your content lives here
│   ├── App.jsx
│   ├── index.js
│   └── index.css
└── package.json
```

---

## ⚡ Quick Start

```bash
# 1. Enter the project folder
cd arun-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
```

App runs at **http://localhost:3000**

---

## ✏️ How to Customise

All your personal data lives in **`src/data.js`**. Edit it to update:

| What | Where in data.js |
|---|---|
| Name, bio, email, phone | `personalInfo` |
| GitHub & LinkedIn URLs | `personalInfo` |
| Skills shown on Hero & About | `skills` |
| Tools section | `tools` |
| Expertise cards | `expertise` |
| Projects | `projects` |

### Adding a project
```js
// In src/data.js
export const projects = [
  {
    title: 'Your Project',
    type: 'Project Type',
    desc: 'Short description of what it does.',
    tags: ['React.js', 'Node.js'],
    bg: '#fce7f3',   // thumbnail background colour
    emoji: '🚀',     // thumbnail emoji
  },
  // ...
];
```

---

## 🎨 Features

- ✅ Dark / light mode toggle (persisted in localStorage)
- ✅ Smooth scroll-triggered fade-in animations (IntersectionObserver)
- ✅ Active nav link highlighting on scroll
- ✅ Fully responsive — mobile drawer menu
- ✅ Rose/pink accent theme matching reference design
- ✅ Ovo + Outfit Google Fonts
- ✅ Contact form with success state

---

## 🏗️ Build for Production

```bash
npm run build
```

Outputs to `build/` — deploy to **Vercel**, **Netlify**, or **GitHub Pages**.

### Deploy to Vercel (easiest)
```bash
npx vercel
```

### Deploy to Netlify
Drag & drop the `build/` folder at netlify.com/drop

---

Made with ❤️ by Arun Chauhan
