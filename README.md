# antonioim.com

Source for [antonioim.com](https://antonioim.com), the portfolio of Antonio Isás, backend engineer.

It's a single-page site exported as static files, with no server or database.

## Stack

- [Next.js 15](https://nextjs.org) (App Router, static export) and React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion for the section transitions
- GitHub Actions and GitHub Pages for deployment

## Run it locally

Requires Node.js 20 or later.

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

To preview the exact files that get deployed, build the site and serve the `out/` folder with any static file server:

```bash
npm run build
npx serve out
```

Run the linter with `npm run lint`.

## Structure

| Path | Contents |
|---|---|
| `lib/data.ts` | Nearly all the site's text: profile, experience, projects, skills and navigation |
| `app/page.tsx` | The page, one component per section |
| `app/components/` | The section components |
| `app/layout.tsx` | Page metadata, including link previews |
| `app/globals.css` | Theme colors and global styles |

Most content changes only need an edit to `lib/data.ts`.

## Deployment

Every push to `main` runs [the deploy workflow](.github/workflows/deploy.yml), which builds the site and publishes `out/` to GitHub Pages.
