# BAMS

Study platform (question bank and courses) for medical students in Algeria. Content so far: second year, Algiers. Live at https://jokojkdtjyt.github.io/bams/ (GitHub Pages, branch `main`).

## Build and publish
`index.html` is generated. Never edit it by hand.

    cd src && python3 patch8.py && cp BAMS_v8.html ../index.html

Then commit and push. The site updates one to two minutes later; check it loads before saying it is live.

- `src/base_index.html`: base app
- `src/v7.js`, `src/v8.js`, `src/v9.js`: features added on top. The signed-out landing page is the last block of `v8.js`
- Question extras in the database: `keys` (words to underline), `hint`, `passage` (true when a lesson passage exists), `block` (lesson `data-block-id` an exam question came from)
- `src/patch8.py`: joins them, adds styles and public config
- `terms.html`: edited directly

Backend: Supabase project `eyrsbpoohooaxnylnizu` (database, sign-in, edge functions). PDFs: Cloudflare R2 bucket `bams-pdfs`.

## Rules
- Never put secret keys, service-role keys or passwords in the frontend or in this repo (it is public). The publishable key is fine.
- Do not change production data, sign-in or row-level security without the owner's approval.
- Do not invent medical content. Never modify original PDFs.
- The owner is not a programmer: explain in plain words, one step at a time, and add no features they did not ask for.
- Keep the landing page simple and direct.
- Design changes inside the app follow `STYLE.md`, the style the owner approved. Read it first.
