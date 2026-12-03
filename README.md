# Tacit — research website

A responsive, static research website built from the five Tacit research Markdown files included in this package. It uses plain HTML, CSS and JavaScript; no npm dependencies are required.

## Run and build

- Open `index.html` directly for a quick local view.
- Run `npm run build` to generate the deployable `dist/` folder.
- Run `npm run preview` to serve the built site locally on port 4173.

## Deployment settings

- Build command: `npm run build`
- Output directory: `dist`
- Vercel settings are included in `vercel.json`.
- Netlify settings are included in `netlify.toml`.

## Accuracy and scope

The site summarizes the supplied research notes; it is not an official Tacit interface, wallet, implementation, investment recommendation, or security audit. It does not display live prices or live protocol counters. The source notes explicitly request verification of opcode counts, contract addresses and audit status; those details are marked as not independently verified here and are not guessed.

The original upload included Vite/React configuration and an `index.html` pointing to `src/main.tsx`, but the `src/` application directory was not among the uploaded files. This package is therefore a working static continuation from the supplied research notes, not a recovery of the missing original React source. The available research files are numbered 01–04 and 06; no 05 research file was present in the upload.
