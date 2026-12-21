# Star Wars Language Translator

A fan-made Star Wars language translator built with **React**, **Vite**, **Tailwind CSS**, and **DaisyUI**, deployed to GitHub Pages via GitHub Actions.

**Live Demo:** https://lucianop07.github.io/StarWars-Language-Translator/

## Features

- **Supported Languages & Scripts:**
  - **Galactic Basic** (English pass-through)
  - **Aurebesh** (custom font rendering)
  - **Mando'a** (phrase matching + expanded word dictionary)
  - **Huttese** (phrase matching + expanded word dictionary)
- **Non-Invasive Sample Phrases:** Selecting a language picks a random sample prompt without overwriting what is currently in the input box.
- **Dynamic Typography:** Applies custom `@font-face` families from `public/fonts/` based on the selected language.
- **Centered Layout & Pinned Footer:** Uses a `min-h-screen flex flex-col` shell with a `max-w-7xl` translator card and a compact DaisyUI footer.

## Tech Stack

- React
- Vite
- Tailwind CSS (`@tailwindcss/vite`)
- DaisyUI
- GitHub Actions + GitHub Pages

## Project Structure

```text
StarWars-Language-Translator/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── fonts/
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── LanguageSelector.jsx
│   │   ├── TranslatorInput.jsx
│   │   ├── TranslatorOutput.jsx
│   │   └── TranslatorPanel.jsx
│   ├── data/
│   │   └── translatorData.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── vite.config.js
```

## Local Development

```bash
# Install dependencies
npm ci

# Start dev server
npm run dev

# Build for production
npm run build
```

## Deployment (GitHub Pages)

1. Ensure `base` in `vite.config.js` matches the exact repository name (case-sensitive):
   ```js
   export default defineConfig({
       plugins: [react(), tailwindcss()],
       base: "/StarWars-Language-Translator/",
   });
   ```
2. Push changes to `main` to trigger `.github/workflows/deploy.yml`.
3. In GitHub **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.

## Disclaimer

Fan-made Star Wars translator — not affiliated with or endorsed by Lucasfilm Ltd. or Disney.