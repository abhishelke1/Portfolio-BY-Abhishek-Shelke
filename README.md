# Abhishek Shelke | Portfolio

A responsive React and Vite portfolio with an illustrated desktop, a Three.js playground, three featured builds, and a filterable archive of 13 projects.

## Run locally

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

The default build uses root-relative assets for Netlify. For GitHub Pages, `npm run predeploy` builds with the repository base path. `npm run deploy` builds and publishes that version to the gh-pages branch.

## Content

- Update project entries, profile URLs and email in `src/data/projects.js`. The first three entries correspond to the previews in `src/components/ProjectVisual.jsx`. Each project can include a public repository name and live URL. Projects without a repository use an email contact link.
- Replace `public/Abhishek-Shelke-Resume.pdf` to update both résumé links.
- Edit `Hero.jsx`, `About.jsx`, `Skills.jsx` and `Contact.jsx` for the introduction, education and experience.
- The Metal Experts preview uses the workshop photo from the project. The graph and duty roster are illustrative mockups.

## Interaction checks

Try the menu, project filters, project and playground dialogs, keyboard controls, email and résumé on desktop and mobile. Animations start on each visit. Use the header or playground play/pause control to toggle motion across the page. Three.js loads when the playground opens. A CSS rendering is available when WebGL is unavailable.
