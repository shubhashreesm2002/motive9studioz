# Studio Master by Motive9

Single-page marketing site built with Next.js (App Router), React and TypeScript.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, then npm start
```

Before you push: `npm run format`, `npm run lint`, `npm run typecheck` and `npm run boundaries`. Then `.\commit.ps1 "What changed"` commits everything with your signature and pushes it.

## Where things live

| Folder            | Holds                                                                            |
| ----------------- | -------------------------------------------------------------------------------- |
| `app/`            | The page, its metadata and fonts, and the styles that belong to the whole page   |
| `features/<name>` | One folder per section: its components, text, behaviour and styles               |
| `components/`     | Pieces used by several sections: buttons, headings, characters, clips, reveals   |
| `lib/`            | Contact details, analytics, small helpers, and content that several sections use |
| `hooks/`          | React hooks used by several sections                                             |
| `public/assets/`  | Images, films and logos                                                          |

A section never imports from another section, and `components/` and `lib/` never import from a section. `npm run boundaries` checks this with the rules in `vaastu.boundaries.json`.

## What to edit

| To change                                              | Edit                                                                                 |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| WhatsApp number, email, links                          | `lib/site.ts`                                                                        |
| Page title, description, link preview                  | `app/layout.tsx`                                                                     |
| Six jobs                                               | `lib/content/jobs.ts`                                                                |
| Divisions and their styles                             | `lib/content/styles.ts`                                                              |
| Films                                                  | `lib/content/films.ts`                                                               |
| Tools tabs, process steps, skill packs, use cases, FAQ | `tools.ts`, `steps.ts`, `packs.ts`, `cases.ts`, `questions.ts` in the feature folder |
| Text of any other section                              | The component in its feature folder                                                  |
| Colours, type, buttons, headings                       | `app/globals.css` (tokens at the top)                                                |
| Look of one section                                    | The stylesheet in its feature folder                                                 |
| Scroll reveals and the swipe rows on phones            | `app/page-wide.css`                                                                  |
| Style preview drawings                                 | `components/style-art/`                                                              |
| Order of the sections                                  | `app/page.tsx`                                                                       |

**Assets:** the supplied characters (background removed, otherwise unaltered) are in `public/assets/team/`, one per job, with `six.webp` and `six-labelled.webp` cropped from the supplied group picture. The page shows the versions in `team/body/`, which have no eyes, and `components/live-eyes/` lays the eyes from `team/eye/` over them so that they blink and look at the pointer or the last tap. The captions character wears dark sunglasses and has no eyes. If you replace a character, redo its body and eye pictures and its numbers in `eye-shapes.ts`. Films and short silent loops are in `public/assets/work/`; each loop `c-name.mp4` has a still `c-name.webp`.

**Divisions:** each one has its own link, such as `/#talking-head`. The YouTube styles are in the file but hidden; see `isHidden`.

**Tools tabs:** logos are in `public/assets/tools/`. Google Flow and VoiceStudio are redrawn from screenshots, without their dark tiles. A tool with no icon, such as VN, shows its name in large type.

**Add a film:** put the video in `public/assets/work/` and add it to `FilmId` and `FILMS` in `lib/content/films.ts`. The hero ring shows every film, and the films section shows the first six. The numbers in `features/desk/desk-film.ts` are measured from the Bevazza film; update them if you change that film.

**Before launch, confirm:** payment provider, pack prices, licence and refunds, revision policy, legal page texts, macOS install steps, permission wording for the sample films, domain, analytics tool. CTA, division, pack and form events are already pushed to `window.dataLayer`.
