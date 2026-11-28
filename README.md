# Pranav Sutar — AI & ML Engineer Portfolio

Personal portfolio built with Next.js 16, React 19, Tailwind CSS v4, and Motion.

## Local Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Your Resume (PDF)

Drop your resume PDF into `public/resume/` (for example, `public/resume/Pranav_Sutar_Resume.pdf`) or save it as `public/resume.pdf`.

`lib/resume.ts` automatically detects the PDF and enables the **Resume** button in the hero, the **View PDF / Download PDF** card in the Experience section, and the footer link.

## Verification

```bash
pnpm typecheck
pnpm build
```

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel and set the **Root Directory** to `project (1)` (or deploy directly from this folder).
3. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom production domain for canonical URLs and Open Graph metadata.
4. Deploy — Vercel automatically builds with `pnpm build` and enables `@vercel/analytics`.
