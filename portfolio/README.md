# Current portfolio

The 26-page website is in `../site/`. Netlify serves only that directory.
The React and TypeScript entries in `src/` generate the pages and bundles. The
builder also uses the media, PDFs, hosting rules and other static resources in
`../site/`. The original release is in Git history. The root-level `src/`,
`public/`, `pages/`, `netlify/functions/` and `scripts/` are from the previous
site and are outside the active build.

From the repository root, use Node 24 and run `npm ci`, then `npm run build`
and `npm run preview`. Inspect the local preview at http://127.0.0.1:4175.
The build writes only to the ignored `portfolio/dist/` and `portfolio/review/`
directories. The approved résumé PDF is a static asset.

After intentional edits, compare `portfolio/dist/` with `site/` and copy only
the approved changed files into `site/`. Run `npm run build:publish` from a
clean checkout to check the generated output against the snapshot. The check
compares file paths and SHA-256 digests. A mismatch stops the build.

Netlify follows the main branch. For a repository-only sync with no deployment,
include `[skip netlify]` in the commit message. Keep review notes, source exports
and local backup archives outside the published directory.
