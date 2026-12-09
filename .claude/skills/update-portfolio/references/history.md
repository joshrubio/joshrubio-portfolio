# History of passes and lessons

Learned from `git log` of this repo. **Append a new entry at the end of every pass** (date, what was added, what was learned, what was left open). Fix wrong entries instead of piling up contradictions.

## Passes so far

| Date | Commits | What happened | Lesson |
| --- | --- | --- | --- |
| 2025-11 | `2d08e70`, `fb224f4`, `6dc4f42` | Template portfolio, project thumbnails, README | Started from a purchased Next.js template (Bootstrap-style classes: `text-300`, `bg-6`, `bg-light`, `btn-gradient`). Reuse those classes rather than adding CSS |
| 2026-03 | `221d350`..`fe11635` | Skills icons, light/dark contrast fixes, Take Away bento gallery | Every new page must be checked in **both themes**; forced colour classes fixed contrast issues. Dark is the default |
| 2026-09-21 | `90564b7` | Single source of truth: `data/projects.ts` generates home grid, `/work` cards and filters; images moved to `public/assets/imgs/projects/<slug>/` | Never hand-write cards. Add data, the rest follows |
| 2026-09-22 | `6e7a1dc` | Six projects (Conquest Brain, Teller Framework, The Long Run, RX Library, RX Library Website, PharmacyTime, HeyTides) and the shared components in `components/projects/ProjectPage.tsx`; `util/image-size.ts` | Build pages from shared blocks. `Figure` measures images at build time. New categories (`automation`, `branding`) were added when a project did not fit |
| 2026-09-22 | `d744075` | RX Library Website rewritten section by section with one screenshot each; a role was corrected | **Confirm the role with the user** for client work ("brand designer, under supervision"). Replace superseded images in the same commit |
| 2026-10-08 | `064f25f`, `ba44d87`, `99df723` | Social preview image, favicon, `.claude/launch.json` | Metadata and the preview config exist; use `portfolio-dev` to verify |
| 2026-10-25 | `ccaabdb` | Siegfried and five satellite apps: real WebP screenshots of each app, diagrams in the light "Claude" style, newest first | Real captures beat mockups. Private repos get no GitHub link |
| 2026-10-25 | `800d957` | All diagrams redrawn in the lighter style: ivory background, one terracotta accent, fewer words | **The diagram style is now fixed** (`assets.md`). Keep file names stable when redrawing so pages need no edits |
| 2026-10-25 | `813be1a` | GitHub badges and buttons added when the satellite repos were made public | Re-check repo visibility on each pass |
| 2026-10-25 | `932763f` | Lifepoint Church rewritten around the current version, with a table of contents, anchors, an architecture diagram, an evolution section and a v1/v2 comparison; WordPress original summarised | **Pattern for replacing an old project**: current version first, evolution after, same slug, `TableOfContents` for long pages, credit teammates |
| 2026-10-25 | `3a86ca1`, `7dc5abb`, `4565def` | Resume updated from the CV, six blog posts drawn from the projects (`data/posts`), new Mesa360 thumbnail | Optional follow-ups after a pass: resume, a blog post about the new work, thumbnails |
| 2026-11-20 | not committed at the time of writing | Added Learn by Doing, The New Paper and Pressroom; rewrote Carmen Zambrano around the Next.js rebuild; created this skill | See below |

| 2026-11-21 | not committed at the time of writing | Added Pan de Vida (multilingual outreach site for a Christian community, AR/ES/EN, RTL) in third position | See "Pass of 2026-11-21" |

## Pass of 2026-11-21 in detail

- Source: local folder `D:\Coding\Pandevida`, repo `joshrubio/Pandevida` (public), live at `www.pandevidaparati.com` (also `pandevida.vercel.app`). Next.js 16, React 19, Tailwind 4, Framer Motion, Resend; three JSON dictionaries; Arabic is the default locale (the bare domain redirects to `/arabic`, with no browser-language negotiation although `PROJECT_CONTEXT.md` says otherwise: **trust the code, not the context file**).
- The user chose: client work ("Pan de Vida", role Design & Development, no people named), **third position** in the grid (after Learn by Doing and Lifepoint Church). Asked before writing, as the rules say.
- Assets: real captures of the live site at 1440x900 (hero, Bible + Jesus, Good News, Who We Are, contact, video collection), Arabic and Spanish versions, phone captures at dpr 2 (Arabic hero, menu with language buttons). Three diagrams (structure, languages, contact). Thumbnail is the hero cropped to 16:9. The footer of the live site shows the community's real emails and phones: **it was never captured**; sections were chosen with `scrollY` to stay above it, and `shot.mjs` masks contact data anyway. The form was not submitted on the live site.
- Sections of the page: Overview, What It Needed to Do, Structure, The Page (a `Carousel` of five captures), Three Languages Right to Left, Contact, Key Decisions, Outcome and Role.
- Things noticed and left out of the page on purpose (reported to the user instead): the contact action has no spam protection or rate limit and sends from Resend's test sender; `PROJECT_CONTEXT.md` says Next.js 15 while `package.json` says 16; some small labels in the video section are hard-coded in English; Google Analytics is loaded from the root layout.
- **Lesson:** props that take plain strings (`FeatureList` `text`, `title`, captions) do not decode HTML entities, so `&apos;` printed literally. Use a plain `'` inside strings and keep `&apos;` only in JSX text.

## Pass of 2026-11-20 in detail

- Sources: GitHub repos `joshrubio/learn-by-doing`, `thenewpaper`, `pressroom` and `carmenmazambrano.nl` (private). **Local folder names do not match repo names**: the `thenewpaper` repo is checked out in the local folder `carmenzambrano`; `carmenmazambrano.nl` is the portfolio of the same journalist (the older WordPress `carmenzambrano.nl` is the page that was rewritten, slug `carmen-zambrano`).
- Real captures of the live sites (`thenewpaper.nl`, `carmenmazambrano.nl`) with contact data masked; the admin console captured from a sandbox copy with fictional subscribers and comments; the Learn by Doing study space captured from a standalone copy with synthetic lessons about this portfolio.
- Pressroom has no UI and holds real contacts in gitignored folders: its page uses diagrams, a terminal and a card built from its fictional example only.
- Twelve diagrams plus the shared `ecosystem.png` (one journalist, three pieces of software) in three folders.
- Environment quirks met: git "dubious ownership" (use `git -c safe.directory=...` per command, do not change global config); the Browser pane may be hidden, so verify with headless Chrome through `puppeteer-core`; every `/projects/*` page logs a 404 for `footer-1/background.png` (relative CSS URL, not caused by new pages).
- **Grid position is the user's call.** The default is newest first, but after this pass the user asked to swap the Carmen Zambrano and Lifepoint Church entries, so Lifepoint sits second and Carmen last. Ask where a rewritten project should go instead of moving it to the top by default.
- **The counter strip** (`components/sections/Static1.tsx`) is derived from `data/projects.ts` (total, web apps = `uxui` or `fullstack`, automation, WordPress), so a pass changes it automatically. "Years of experience" counts full years since January 2022 (`EXPERIENCE_START`) and grows by itself. The strip has five items: one row from `xl`, three plus two on `lg`. If a new category ever needs a counter, add it there and recheck the wrapping at 1100 and 1280 px.
- **Corrections the user made after the first delivery** (each became a rule): (1) three landscape admin screenshots in a `Gallery` rendered as tall slivers, so the `Carousel` component and the "Layout cases" table exist; (2) the TheNewPaper page treated publishing as one bullet although it is the product's main flow, so there is now a "Publishing an Article" section and the "Feature coverage" rule; (3) the user chose where rewritten projects sit in the grid.
- **Side change in the TheNewPaper repo during the same session:** the phone navigation stacked its links, so it was replaced by a burger menu (`src/components/ui/MobileMenu.tsx`, new `nav.menu` and `nav.closeMenu` keys in the three dictionaries). The portfolio's phone screenshots of the newspaper show the new menu, so they only match the live site after that change is deployed. When a pass changes a project's UI, retake its screenshots afterwards and say whether the live site matches.
- Sandbox publishing run: the real publish flow can be exercised end to end on a sandbox copy with `PUBLISH_MODE=local` (it writes article files and photos to the copy, nothing to GitHub). Titles must be new on every run (a repeated title is refused). Hide the Next.js dev badge (`nextjs-portal`) before capturing.
- **Second session, 2026-11-20 (portfolio only):** (1) `/work` cards had a fixed 450 px image height that cropped thumbnails; the image box is now 16:9 on desktop and phones. (2) The site became bilingual: English at the existing URLs and Spanish under `/es` (see `references/i18n.md`). The user chose "base and home" as the scope, a translate button **in the navbar** (first click translates and shows a module, the browser remembers the language, and a module offers to translate pages in another language, so there is no permanent bar), and a notice when Spanish is selected. A first version with a strip above the navbar was rejected. (3) The hero technology strip hover was broken: the dark-theme rule forced `border: 0 !important`, so the gradient ring never showed and only the border colour crept in late; replaced by a fading ring and a small lift. (4) Home grid order was curated: Teller Framework, MOODS and Take Away were moved up, interleaved between the Siegfried satellites and never side by side. The order is data (`data/projects.ts`) so `/work` follows it too.
- **Lessons from the i18n work:** a matcher string written through a shell heredoc lost a backslash and silently matched nothing (check with `curl` for `x-middleware-rewrite`); relative asset URLs break under `/es`; adding controls to the navbar overflowed phones, so the language switch is one small button below 576 px, the brand shrinks, and in the 992 to 1099 px range the social icons are hidden; the template had pre-existing issues that were left alone and reported: placeholder testimonials, a contact form with `action="#"`, "william.design" in the mobile menu (fixed because it was a visible leftover).
- Left open: no blog post, no Resume/Skills changes, README only touched where it described the workflow; Pressroom's README says "early scaffold", which the page repeats.

## Redesign pass of 2026-11-21 in detail (branch `redesign/general`)

- **What changed:** the purchased Bootstrap template was replaced by an atomic design system on Next 16, React 19 and Tailwind v4. Atoms and molecules carry the styles (`cva` variants, tokens in `styles/tokens.css`); organisms and pages only compose typed props. ESLint forbids `any`, `style` and `className` outside atoms and molecules. Plan and phases: `docs/redesign-plan.md`.
- **Case studies:** all 26 pages use the blocks exported from `components/case-study` (same names as the old `ProjectPage.tsx`, plus `BulletList`, `Callout`, `Columns`, `NumberedFeatures`, `ScreenStrip`, `TagList`, `Bento`). Page template: `ProjectPage` > `ProjectHeader` > `ProjectBody` > `Section`. A new page is written with those blocks only, no HTML.
- **Verification method that worked:** before touching anything, snapshot every route in both languages (status, title, h1, normalized text of `<main>`, images, links) and compare after each migration. It caught two real content losses that a visual check missed (rows with text beside images were converted to image-only grids).
- **Lessons:** (1) the dev server returns random 500s when many routes compile at once; re-run only the failing routes before suspecting the code. (2) Restoring an old page next to its new copy creates a duplicate route and poisons the dev cache; restart the server and clear `.next/dev` and `.next/types`. (3) `tailwind-merge` drops a custom font-size when it sits next to a text color unless it is registered in `lib/cn.ts`. (4) Git Bash rewrites arguments that look like paths; set `MSYS_NO_PATHCONV=1` when passing a regex starting with `/`.
- **Left open:** the pricing FAQ answers are template filler (the same sentence about energy-efficient homes six times), services cards 3 and 4 have no description, and the plan prices are unverified; the template stock mockups of `/services` were dropped on purpose.

## Pass of 2026-12-04 in detail

- Added Ekklesias (first) and Punto de Vida (second) at the top of the grid. A third project was announced by the user and not yet given.
- Ekklesias: local folder `D:\Coding\Record`, repo `joshrubio/ekklesias` (public), `ekklesias.vercel.app`. The live landing works but `/c/lifepoint` and `/r/lifepoint` return 404 there, so the page links it as "Product Page" and says the demo church runs locally. `PLAN-FUTURO.md` is private: never publish its content. The admin panel is Spanish only.
- Punto de Vida: local folder `punto-de-vida-website`, private repo, `punto-de-vida-website.vercel.app`. Its photos show church members and children: the captures swap them (puppeteer request interception) for wide group shots, mask the church phone and skip the team section and footer. Pending content on the live site: bank details, contact channels, two meeting times, team names.
- **Resource use matters.** The user runs several sessions on one machine and asked not to leave servers, ports or containers running. Start a server only for the capture or check that needs it, stop it right after, and run Supabase with `-x studio,realtime,edge-runtime,logflare,vector,imgproxy,postgres-meta,supavisor`.
- **Sandbox Supabase beside the user's own:** change `project_id` and move the ports (5432x to 5532x) in the copy's `supabase/config.toml`; finish with `supabase stop --no-backup`. Never run a project's `demo:reset` against the user's database.
- A stale Docker socket made Docker Desktop quit on start; opening it by hand fixed it. Ask the user instead of deleting Docker files.
- The machine is slow on a first dev compile (over a minute) and image optimisation: wait for `main img` to be `complete` before judging a screenshot, or images look blank.
- Pre-existing, left alone: a hydration error with reduced motion (also on older case studies) and a duplicate React key "Proyectos" on `/es`.
- Thumbnails for UI projects: a `card.webp` of 1536x864 (eyebrow, title, one line, three pills, tilted screenshot).
- Third project: Leads Almería (private repo, local Flask tool for the Tentwright studio, no live site). No GitHub link, no code excerpts. User decisions: name Tentwright without contact data, and describe its input only as public listings of local businesses.
- Never read or copy its data folder. Screenshots come from a sandbox copy of the code seeded with invented businesses, example prices and discounts and a placeholder `.example` email; temporary `.claude/launch.json` entry on a spare port, restored afterwards.
- Local Python apps: copy the code to the scratchpad, point nothing at the real database, run with the project's own venv and `-B`. Give every invented business a unique word or the app groups them as one multi-site owner.
- Fourth project: Lectr (`joshrubio/Lectr`, private, local folder `D:\Programs\LeedPDF-Web\app`), a fork of LeedPDF by Rudi K (AGPL-3.0). **For a fork, credit the author and separate inherited from added** (a meta tile, a section and a button to the original). Never open the sibling `backups` or `browser-profile` folders.
- A static web build can be captured with no server and no port: puppeteer request interception serving `build/` on a fake `https://<app>.test` origin, with a scratch profile. Sample documents were invented PDFs printed from HTML (`outline: true` gives chapters).
- In canvas apps, click inside the page and check the editor has focus before typing, or the keystrokes run keyboard shortcuts. View preferences persist between capture runs.

## Pass of 2026-12-09 in detail

- Request: show the "LLM Engineer" experience built through personal projects (Teller, Conquest, Siegfried, Pressroom, Learn by Doing). All five already had case studies, so the pass only touched the Resume and Skills of the home page, in both languages. No new project, no new assets.
- The Resume is plain data: `home.resume.jobs` in `i18n/dictionaries/en.ts` and `es.ts` (period, role, company), rendered by `HomeResume` and `ResumeEntry`; no component change needed. New first entry: "LLM Engineer", "Jun 2026 - Present", company line "Personal Projects: Teller, Conquest, Siegfried, Pressroom, Learn by Doing". The start date is Teller's first commit (2026-06-17); the others began on 2026-08-27 (Conquest), 2026-10-07 (Siegfried), 2026-10-29 (Pressroom) and 2026-11-08 (Learn by Doing). Dates come from `git fetch --depth=2000` plus `git log --reverse`.
- Skills live in `data/site.ts` (`skillItems`, language neutral). Added to "Others": RAG (Siegfried: Voyage AI embeddings and pgvector), MCP (Learn by Doing, `scripts/mcp-server.js`) and Context Engineering (Teller, nodes declare `load-with`). Each one was checked in the code before listing it.
- Lessons: a fresh clone has no `node_modules` (`npm ci` first). `next dev` rewrites `next-env.d.ts` and creates an untracked `AGENTS.md`; restore and delete both before committing, and before any `git stash pop`, which aborts otherwise. At baseline the home page is 410 px wide on a 390 px phone viewport, so that overflow is not caused by a pass. `Reveal` panels stay hidden in an element screenshot until scrolled into view, so scroll through the section first.
- Left open: not committed or pushed (the live site only changes after a push), CV not updated with the LLM Engineer role, no blog post.

## Project sources and relationships

| Project | Repo | Visibility | Live | Notes |
| --- | --- | --- | --- | --- |
| Siegfried + Janus, Siren, Themis, Athena, Argus | `joshrubio/<Name>` | public (made public 2026-10-25) | | Satellites of Siegfried |
| Conquest Brain, Teller Framework | `Conquest-Brain`, `Teller` | public | | Automation, no UI |
| Learn by Doing | `learn-by-doing` | public | | Claude Code plugin, v0.9.0 |
| Pressroom | `pressroom` | public | | Early scaffold; contacts private and gitignored |
| The New Paper | `thenewpaper` | public | thenewpaper.nl | Local folder `carmenzambrano` |
| Carmen Zambrano portfolio | `carmenmazambrano.nl` | private | carmenmazambrano.nl | Replaced the WordPress site |
| RX Library, PharmacyTime, HeyTides, The Long Run | client work (Proventheory) | private | | Describe the work, not internal data |
| Lifepoint Church | built with Oswaldo | | iglesialifepoint.com | v1 WordPress, v2 custom platform |
| Ekklesias | `ekklesias` | public | ekklesias.vercel.app | Local folder `Record`; demo church not online |
| Punto de Vida | `punto-de-vida-website` | private | punto-de-vida-website.vercel.app | Church website; photos of members, see the 2026-12-04 pass |
| Pan de Vida | `Pandevida` | public | pandevidaparati.com | Local folder `Pandevida`; client work; footer of the live site shows real contacts, never capture it |
| Leads Almería | `leads-almeria` | private | none (local tool) | Client Tentwright; never touch its data folder |
| Lectr | `Lectr` | private | none (local app) | Fork of `rudi-q/leed_pdf_viewer`; local folder `D:\Programs\LeedPDF-Web` |
