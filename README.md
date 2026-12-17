# Aditya Sharma — Portfolio

A responsive, static Astro portfolio about curiosity and two projects: ICE-A Class Hub and HeatSync. Charcoal, off-white, and cyan; no remote fonts, tracking, or runtime framework dependency.

## Run locally

Requires Node.js 22.12 or newer (Astro 6.4.8).

```bash
npm ci
npm run dev
```

Open the URL printed by Astro. `npm run check` generates Astro types and checks TypeScript source. `npm run build` compiles the Astro pages and creates the static website in `dist/`. `npm run preview` serves that build locally.

## Edit

- `src/data/portfolio.ts`: name, email, biography, project descriptions and links.
- `src/styles/global.css`: colors, typography, layout, and responsive styles.
- `src/pages/index.astro`: homepage and email-copy interaction.
- `src/components/Project.astro`: native project disclosures, usable without JavaScript.

The contact link opens the visitor’s mail app. The copy button uses the clipboard when available and selects the email with instructions otherwise. This static site does not submit or store contact messages.

## GitHub Pages

Create a public repository named `adityaforacademics-creator.github.io`, and upload this directory’s contents to its `main` branch. Include `.github/workflows/deploy.yml` and `package-lock.json`; exclude `node_modules`, `dist`, and `.astro`.

In **Settings → Pages → Build and deployment**, choose **GitHub Actions**. Each push to `main` checks, builds, and deploys the website. If the first workflow ran before Pages was enabled, rerun it from the Actions tab.

The workflow derives the canonical domain and base path from GitHub Pages configuration, so both a username.github.io repository and a project repository work. For another static host, use build command `npm run build`, output directory `dist`, environment variable `SITE_URL` for the HTTPS origin, and `BASE_PATH` if hosted in a subdirectory. Without a domain, no placeholder canonical URL is emitted.

## Accessibility

Semantic headings and landmarks, keyboard focus states, skip navigation, reduced-motion support, responsive layouts, project disclosures, and clipboard feedback. Project content is rendered as HTML at build time; only the copy-email interaction needs JavaScript.

No résumé, portrait, social account, project statistics, testimonials, or experience credentials have been invented. The Class Hub URL comes from the owner’s supplied project link.
