# Ifrah Naeem — Portfolio

A responsive Next.js App Router portfolio built for Vercel. Includes animated editorial-style sections, CSS 3D project artwork, dynamic case-study routes, a public projects API and a server-side contact endpoint.

## Run locally

1. Install Node.js 20.9 or newer.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Visit http://localhost:3000.

## Add a project

Open `data/projects.ts` and copy one object in the `projects` array. Give it a unique `slug`, title, cover, intro and case-study content. The slug automatically creates `/work/your-slug`. For the visual cover, use one of the existing `cover` keys (`tablemate`, `empowerher`, `savor`) or add a new visual component in `components/project-art.tsx` and matching CSS. Commit and redeploy to Vercel.

The public API at `/api/projects` returns the project data as JSON. Project editing is intentionally file-based: Vercel's serverless filesystem is not a persistent database, so do not write new project records to local files from an API route. If you later want a browser-based admin panel, connect a persistent database such as Vercel Postgres or Supabase and add authentication before enabling writes.

## Contact form backend

The endpoint `POST /api/contact` validates the fields and sends an email through Resend. Add these environment variables in Vercel Project Settings → Environment Variables:

- `RESEND_API_KEY` — your Resend API key
- `CONTACT_TO` — destination email (defaults to `naeemifra67@gmail.com`)
- `CONTACT_FROM` — a sender identity verified in Resend (Resend's onboarding sender is for testing)

Without `RESEND_API_KEY`, the endpoint returns a helpful configuration error and the email address remains available on the site.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected framework as **Next.js** and the default build command `next build`.
4. Add the Resend environment variables if you want the contact API to send email.
5. Click **Deploy**. Vercel will build the app and provide a public URL.

## Content accuracy notes

- TableMate AI is explicitly labelled an independent concept project, not a live client deployment.
- Savor is an independent concept exploration and should be replaced with verified work if it does not represent a real project.
- EmpowerHer is based on the academic project details provided for the portfolio.
- Update dates, project claims, role descriptions and links to match the final approved CV before publishing.
