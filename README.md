# Personal website

Source of [fernandolpz.dev](https://fernandolpz.dev), a single-page portfolio built with React and Vite.

## Run it

```bash
git clone https://github.com/FernandoLpz0911/Personal-Webpage.git
cd Personal-Webpage/PersonalWebpage
npm install
npm run dev      # http://localhost:5173
```

`npm run lint` checks the code and `npm run build` writes the production site to `dist/`.

## Where things are

- `PersonalWebpage/src/components/`: One component per page section. Projects are two lists at the top of `Projects.jsx`
- `PersonalWebpage/chicago-311/`: A page about one project, plain HTML
- `PersonalWebpage/src/styles/`: One stylesheet per section; `global.css` holds the shared colors and fonts
- `PersonalWebpage/public/`: Images and the resume PDF
