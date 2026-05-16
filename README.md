# Abel Dereje Portfolio

Modern Next.js portfolio for Abel Dereje.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Vercel Deployment

This project is Vercel-compatible as a standard Next.js App Router app.

- Framework preset: `Next.js`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: leave empty/default

If Vercel shows `404: NOT_FOUND`, check these project settings:

- `Root Directory` should be the folder containing `package.json`, `app/`, and `components/`.
- If this repo itself is the project root, leave `Root Directory` empty.
- If this folder is inside a larger repo, set `Root Directory` to `Portfolio`.
- `Framework Preset` should be `Next.js`.
- Do not override the output directory for this project.
