# Fatima Ajike Gidado — Portfolio

A responsive Next.js portfolio starter with a built-in content fallback, case-study pages, theme switch, and a contact form endpoint prepared for Supabase.

## Local setup

1. Install Node.js 20.9+ (Node 22 recommended).
2. Open this folder in VS Code.
3. In VS Code, open **Terminal → New Terminal** and run:

```bash
npm install
cp .env.example .env.local
npm run dev
```

4. Visit http://localhost:3000.

The portfolio and project case studies render from `lib/projects.ts` even when Supabase is not configured. The contact form will display an email fallback until Supabase is connected.

## Supabase setup

1. Create a Supabase project.
2. In **Project Settings → API**, copy the project URL and anon key into `.env.local`.
3. Copy the service role key into `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`. Never prefix this key with `NEXT_PUBLIC_`, never commit it, and never expose it in browser code.
4. Run `supabase/schema.sql` in the Supabase SQL Editor.
5. Deploy the app with the same environment variables in Vercel.

Example `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY
OWNER_EMAIL=abdulkarimopeyemi@gmail.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Content editing

Project content is in `lib/projects.ts`. Update the project title, summary, tags, links, approach, results and limitations there. Only publish metrics supported by the source notebook/report. Do not add a live-demo link unless the application is actually deployed.

## Deployment

Push the project to GitHub, import the repository into Vercel, add the environment variables, and deploy. Add your own domain in Vercel's project settings after deployment.

## Current implementation status

- [x] Responsive editorial portfolio homepage
- [x] Featured project cards and project case-study routes
- [x] Light/dark theme toggle
- [x] Education entry
- [x] GitHub, LinkedIn and email links
- [x] Contact form endpoint with validation and honest offline fallback
- [x] Supabase SQL starter for messages, project records and public media
- [ ] Supabase-backed project editing and owner-only admin dashboard
- [ ] Secure owner login and media upload workflow
- [ ] CV download and complete biography after the updated CV is supplied
- [ ] Replace abstract project artwork with verified notebook charts/screenshots

## Important project evidence notes

- Nexora Care results use the current notebook's clinic-specific Random Forest vs seven-day naive baseline evaluation. The Hillcrest training sample is smaller, and some zero-volume test days are excluded from MAPE.
- Dime Logistics case-study results use the latest evaluation notebook metrics. The README and notebook contain differing eligible-delivery totals; those totals have intentionally not been combined.
- Fraud Detection results are reported separately by model because the notebook reports different average-precision values for Random Forest and logistic regression. Dataset provenance should be confirmed before linking or redistributing raw data.
