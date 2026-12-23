# BRITECH Technologies

A responsive, dark premium technology studio website for Brian, built with React, Vite, Three.js and React Three Fiber.

## Included
- Responsive single-page website with Home, About, Services, Projects, Process and Contact sections
- Procedural 3D hero scene (no external model download required)
- Reduced-motion support and mobile-friendly rendering
- Brand favicon and social sharing cover
- SEO metadata, canonical URL and ProfessionalService structured data
- Vercel SPA rewrite configuration

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Create a new Vercel project and import this folder from a Git repository, or deploy it with the Vercel CLI.
2. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
3. Add the domain `britech.ispflow.co.ke` in Vercel Project Settings → Domains.
4. Add the exact DNS record Vercel displays to the DNS provider authoritative for `ispflow.co.ke`. Do not change the root domain or existing ISPFlow records.
5. Wait for Vercel to verify the domain and issue HTTPS, then test `https://britech.ispflow.co.ke`.

## Before public launch
- Replace the generic WhatsApp link in `src/App.jsx` with Brian's business WhatsApp number in international format (Kenya: 2547XXXXXXXX).
- Replace `hello@britech.ispflow.co.ke` with a working email address, or configure a form backend.
- Verify project descriptions and links reflect the exact public status of each project.
- Add a real portrait/headshot and real project screenshots if desired.
- Confirm the canonical URL if a different subdomain is selected.

## Contact form behaviour
The form currently opens the visitor's default email application with the enquiry prefilled. It does not store or transmit data to a server. Configure a form provider or backend before claiming server-side enquiry delivery.
