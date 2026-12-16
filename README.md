# mihretf.github.io

Personal portfolio of **Mihret Fekadu**, a Computer Science student at Addis Ababa University working toward research on large language models for low-resource languages.

Live site: <https://mihretf.github.io/>

Built with React 19, Vite, and React Router. Icons come from `lucide-react`, and project READMEs are rendered with `react-markdown`.

## Editing content

All site content lives in [`src/data/siteData.js`](src/data/siteData.js):

| Export | What it controls |
| --- | --- |
| `profile` | Name, role, contact links, research interests, and the "path" timeline on the home page |
| `projects` | Project cards, project detail pages, and the README each one loads from GitHub |
| `researchItems` | Research notes on `/research` |
| `writingItems` | Articles on `/writing` |
| `personalDetails` | Education, work, skills, and interests on `/about` |

Contact links in `profile.links` that are left empty (`''`) are hidden automatically, so add your email or LinkedIn URL there to show them on the Contact page.

To change which projects appear on the home page, edit `featuredSlugs` in [`src/pages/HomePage.jsx`](src/pages/HomePage.jsx).

## Design system

The look is light and calm, with frosted-glass surfaces over a soft colour field, inspired by Apple's interface style.

- **Tokens** (colours, radii, shadows, fonts) are CSS variables in [`src/index.css`](src/index.css).
- **Component styles** are in [`src/App.css`](src/App.css).
- **Type**: Inter for UI and headings, with Instrument Serif italics for accents.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#F7F8FB` | Page background |
| `--ink` | `#1D1D1F` | Primary text |
| `--muted` | `#6E6E73` | Secondary text |
| `--blue` | `#0071E3` | Links and primary buttons |
| `--indigo` | `#5E5CE6` | Accents and numbering |
| `--violet` | `#BF5AF2` | Gradient end |
| `--glass` | `rgba(255,255,255,.58)` | Frosted card surface |

Elements with the `reveal` class fade in on scroll (see [`src/hooks/useReveal.js`](src/hooks/useReveal.js)). Motion is disabled for visitors who prefer reduced motion.

## Development

```sh
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run build    # production build in dist/
```

## Deployment

GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) builds the site and deploys it to GitHub Pages on every push to `main`.
