# Moving to Vercel (later)

Vercel Pro is required for commercial use (the free Hobby plan is non-commercial).

The site is a static export with no server code, so it deploys to Vercel as it is.

## Order matters
1. Create the Vercel project from the GitHub repo (Senovra/Vinds-Tea) and add the environment variables
   from .env.example (NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, NEXT_PUBLIC_WEB3FORMS_KEY,
   NEXT_PUBLIC_ALLOW_INDEXING). Leave NEXT_PUBLIC_BASE_PATH empty.
2. Test the Vercel preview URL fully: every page, the enquiry form, the video.
3. Add vinds-tea.site as a domain in Vercel. Vercel shows the exact DNS records needed.
4. Only with explicit written approval, change GoDaddy DNS to the records Vercel gives.
   Do NOT touch MX, SPF, DKIM or other Titan email records. Check email still works afterwards.
5. Once HTTPS is valid on Vercel, disable the GitHub Pages workflow (delete .github/workflows/deploy-pages.yml)
   and remove public/CNAME.
6. Only then make the GitHub repo private. A private repo on a free GitHub plan stops GitHub Pages,
   so the old site goes offline at that moment. This is expected.

## Optional later
- Replace src/lib/submit-enquiry.ts with a Vercel route handler plus an email service. Components
  call only submitEnquiry(), so nothing else changes.
- Add real middleware-based maintenance (an HTTP 503) if needed.