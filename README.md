# Vinds Tea International: corporate website

Informational corporate website for Vinds Tea International (Pvt) Ltd. Built by Senovra.
Live: https://vinds-tea.site/

Stack: Next.js (static export), React, TypeScript, Tailwind CSS v4, Framer Motion, Cloudinary.

## Run locally (Windows PowerShell)

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # must pass before every push

Copy .env.example to .env.local and fill in what you need.

## Deploy

Pushing to main deploys to GitHub Pages through .github/workflows/deploy-pages.yml.
See docs/DEPLOYMENT.md. Maintenance mode is a single switch: src/content/maintenance.ts.

## Where to edit things

See docs/CONTENT-EDITING.md. Content lives in src/content/. Page visibility is in src/content/pages.ts.

## Rules

Never publish invented facts: history, awards, certifications, statistics, factory details or testimonials
must come from the client. Record every fact in docs/CONTENT-REGISTER.md.