# Heart Rhythm Associates website

React + Vite + TypeScript + Tailwind CSS v4 + React Router.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/lib/site.ts` | Verified practice facts (phone, email, address, map links) |
| `src/lib/services.ts` | All 8 services: copy, symptoms, steps, options, FAQs |
| `src/lib/physicians.ts` | Physician bios and credentials |
| `src/lib/seo.ts` | Page titles, meta tags, JSON-LD (verified facts only) |
| `src/components/` | Layout (header, footer, mobile bar), UI primitives, appointment form |
| `src/pages/` | Home, About, Services, ServiceDetail, Contact, NotFound |
| `public/images/` | Images taken from the current hracardiology.com |

Service pages keep their existing URLs at the site root (e.g. `/pacemaker-implantation`).

## Items needing practice review before launch

### Integrations
- **Appointment form backend.** None exists. Set `VITE_APPOINTMENT_ENDPOINT` to an approved, HIPAA-appropriate endpoint that accepts JSON `{firstName,lastName,email,phone,contactMethod,message}` and returns 2xx. Until then the form validates but shows "not available, details were not sent" and never a success message.
- **Redirects / SPA fallback.** `public/_redirects` (Netlify/Cloudflare Pages format) redirects `/about-us`, `/contact-us`, `/appointment`, `/services/:slug` and serves `index.html` for all other paths. Replicate on other hosts. Existing URLs for Home, About, Services, Contact and the 8 service pages are unchanged.
- **Search indexing.** Titles/meta/JSON-LD are set client-side. Add prerendering or SSR if search visibility matters.

### Content to confirm
- **Phone number.** The current site's mobile bar uses 540-375-9375; everything else uses 252-317-3030. This build uses 252-317-3030 everywhere.
- **Clinical copy.** Adapted from the current site with outcome claims softened ("life-saving", "cure", "clinically proven", "high success rate" removed; battery-life and procedure-time figures generalized). A physician must review all service text and FAQs.
- **Testimonials.** Omitted. The current site's Google-review quotes, "4.7" rating and "thousands of patients" claim are unverified.
- **Office hours and insurance.** Not published on the current site, so not shown.
- **Privacy / Notice of Privacy Practices links.** Footer has a TODO in `src/components/Layout.tsx`; add once the practice supplies the approved documents.
- **Practice statistics.** "Since 2000" uses the verified founding date (Dec 5, 2000). The current site's "30+ combined years" and "7 services" figures were not reused.

### Assets
- Hero and service photography are stock images from the current site. Replace with real practice and physician photos.
- `about` page image (`team.webp`) is only 670px wide; supply a higher-resolution photo.
- Physician headshots are the 512px avatars from the current site.
- The logo is the existing file (`logo.webp`, 808×284) at its original proportions; a vector (SVG) version would be better.

### Accessibility
Built toward WCAG 2.2 AA (contrast, visible focus, labelled form fields, keyboard-accessible dropdown and mobile menu, 44px targets, reduced motion). Run a screen-reader and automated audit (e.g. axe) before launch.
