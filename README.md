# Henrik Santos — Portfolio

Personal site in Portuguese and English, built with React, TypeScript and Vite.

- Public site: https://henriksantos.github.io/
- Professional content: `src/content.ts`
- Current UI: `src/App.tsx` and `src/index.css`
- Résumés: `public/static/documents/` (regenerate with `python scripts/build_cv.py`, using ReportLab).

## Local development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

GitHub Actions publishes the production build to GitHub Pages on pushes to `main`.
