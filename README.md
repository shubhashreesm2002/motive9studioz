# Studio Master by Motive9

Shop page for the Studio Master skill packs, plus policy pages. Built with Next.js (App Router), React, TypeScript, Tailwind CSS and shadcn parts on UI SDK (still a beta).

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
| `components/`     | Pieces used by several sections: headings, links, characters, clips, reveals     |
| `lib/`            | Contact details, analytics, small helpers, and content that several sections use |
| `components/ui/`  | shadcn parts, added with `npx shadcn@latest add <name>`, and the kgcraft button  |
| `public/assets/`  | Images, films and logos                                                          |

A section never imports from another section, and `components/` and `lib/` never import from a section. `npm run boundaries` checks this with the rules in `vaastu.boundaries.json`.

## What to edit

| To change                                      | Edit                                                |
| ---------------------------------------------- | --------------------------------------------------- |
| WhatsApp number, email, links                  | `lib/site.ts`                                       |
| Page title, description, link preview          | `app/layout.tsx`                                    |
| Six jobs                                       | `lib/content/jobs.ts`                               |
| Skill packs, their styles and the prices shown | `lib/content/packs.ts`                              |
| Kinds of video in the enquiry form             | `lib/content/styles.ts`                             |
| Terms, privacy, refunds                        | `app/terms`, `app/privacy`, `app/refunds`           |
| Films                                          | `lib/content/films.ts`                              |
| How-it-works steps, FAQ                        | `packs.ts` and `questions.ts` in the feature folder |
| Text of any other section                      | The component in its feature folder                 |
| Colours, type, headings                        | `app/globals.css` (tokens at the top)               |
| Buttons                                        | `components/ui/kgcraft-button-variants.tsx`         |
| Look of one section                            | Its component, or the stylesheet in its folder      |
| Scroll reveals and the swipe rows on phones    | `app/page-wide.css`                                 |
| Style preview drawings                         | `components/style-art/`                             |
| Order of the sections                          | `app/page.tsx`                                      |

**Assets:** the supplied characters (background removed, otherwise unaltered) are in `public/assets/team/body/`, one per job, with their eyes taken out, and `components/live-eyes/` lays the eyes from `team/eye/` over them so that they blink and look at the pointer or the last tap. The captions character wears dark sunglasses and has no eyes. If you replace a character, redo its body and eye pictures and its numbers in `eye-shapes.ts`. Films and short silent loops are in `public/assets/work/`; each loop `c-name.mp4` has a still `c-name.webp`, and the drawings use some stills on their own. Loops of the skill pack styles are in `public/assets/styles/`, as `name.mp4` and `name.webp`.

**Add a film:** put the video in `public/assets/work/` and add it to `FilmId` and `FILMS` in `lib/content/films.ts`.

**Payments:** the buy buttons post to `app/api/checkout`, which opens a Dodo Payments checkout. Copy `.env.example` to `.env.local` and fill in the key and the 17 product ids: all packs + editor, and each pack with and without the editor. The products with the editor also need a licence key in Dodo, as the editor’s own README explains. Without them, buyers see `/checkout-problem` and nothing is charged. Dodo emails the files, so this site stores nothing. The price a buyer pays is the one on the Dodo product: change it there and in `PRICES` in `lib/content/packs.ts` together. Never put test keys on the public site, because test cards are public.

**Events:** button clicks, checkout starts and form events are pushed to `window.dataLayer`. No analytics tool reads them yet.
