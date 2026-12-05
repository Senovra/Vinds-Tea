# Deployment (GitHub Pages)

Pushing to main builds and deploys the site (.github/workflows/deploy-pages.yml). Takes about 2 minutes.

## Normal release
    npm run build        (must pass)
    git add .
    git commit -m "Describe the change"
    git push
Then watch the Actions tab for a green tick and hard-refresh https://vinds-tea.site/ (Ctrl+Shift+R).

## One-time GitHub settings
Settings > Pages: Source = GitHub Actions; Custom domain = vinds-tea.site; Enforce HTTPS ticked.
Settings > Secrets and variables > Actions > Variables:
- WEB3FORMS_KEY: the form service access key (enquiries stop working without it)
- CLOUDINARY_CLOUD_NAME: the Vinds Cloudinary cloud name (needed to show Cloudinary media)

## Flags set in the workflow
- NEXT_PUBLIC_ALLOW_INDEXING=false: the site is hidden from search engines until launch.
- NEXT_PUBLIC_SHOW_SAMPLES / SHOW_STOCK: design-preview content. Set SHOW_SAMPLES to "false" after client review and remove SHOW_STOCK once real media exists.

## Go-live checklist
1. Set ALLOW_INDEXING to "true".
2. Set SHOW_SAMPLES to "false", delete SHOW_STOCK.
3. Confirm every public page contains only approved facts (docs/CONTENT-REGISTER.md).
4. Add the real Open Graph image (slot og/default) and update public/llms.txt.

## Roll back a bad release
    git revert HEAD
    git push
(or revert a specific commit). Do not force-push.

## Maintenance mode
Edit src/content/maintenance.ts: enabled: true. Commit and push. Set back to false to reopen.

## Never
Do not change GoDaddy DNS without explicit approval. Do not touch the Titan MX records
(they carry the company email).