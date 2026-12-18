# mihretf.github.io

Personal portfolio of **Mihret Fekadu**, a Computer Science student at Addis Ababa University working toward research on large language models for low-resource languages.

Live site: <https://mihretf.github.io/>

Built with React 19, Vite, and React Router. Icons come from `lucide-react`, and project READMEs are rendered with `react-markdown`.

## Editing content

All site content lives in [`src/data/siteData.js`](src/data/siteData.js):

| Export | What it controls |
| --- | --- |
| `profile` | Name, nickname, role, contact links, and research interests |
| `projects` | Project cards, project detail pages, and the README each one loads from GitHub. Each project has an `image` (dark theme) and an `imageLight` (light theme) illustration, and a `category` (`research`, `deep-learning`, `classic-ml` or `engineering`) for the Projects filter. Projects without a public repository leave out `links.github` and `links.readme`, and their buttons are hidden |
| `milestones` | The milestones timeline on the home page: what is happening now and what comes next |
| `personalDetails` | Education, work, skills, and interests on `/about` |

Contact links in `profile.links` that are left empty (`''`) are hidden automatically, so add your email or LinkedIn URL there to show them on the Contact page.

To change which projects appear on the home page, edit `featuredSlugs` in [`src/pages/HomePage.jsx`](src/pages/HomePage.jsx).

## Design system

The site is dark by default: deep charcoal with warm gold and sky-blue accents, Playfair Display headlines, and softly glowing cards. A light theme is available from the sun/moon button in the navigation bar. The visitor's choice is saved in `localStorage` and applied before the page paints, so there is no flash of the wrong theme.

- **Tokens** (colours, radii, shadows, fonts) are CSS variables in [`src/index.css`](src/index.css). Shared tokens sit in `:root`, and each theme overrides the rest under `html[data-theme='dark']` and `html[data-theme='light']`.
- **Component styles** are in [`src/App.css`](src/App.css).
- **Type**: Playfair Display for headlines and accents, Inter for body text and UI.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#12161A` | `#F8F8F6` | Page background |
| `--text` | `#E2E8F0` | `#1A1D24` | Primary text |
| `--muted` | `#8794A5` | `#6B7685` | Secondary text |
| `--accent-text` | `#F5A623` | `#A15F00` | Gold accent text (darker in light mode for contrast) |
| `--accent-2-text` | `#61AFEF` | `#1F6FB2` | Blue accent text |
| `--card` | `rgba(34,39,49,.76)` | `rgba(255,255,255,.66)` | Card surface |

The brand colours `--gold` (`#F5A623`), `--peach` (`#E59866`) and `--sky` (`#61AFEF`) are the same in both themes. Primary buttons use the gold-to-peach `--gold-gradient`.

Elements with the `reveal` class fade in on scroll (see [`src/hooks/useReveal.js`](src/hooks/useReveal.js)). Motion is turned off for visitors who prefer reduced motion.

## Development

```sh
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run build    # production build in dist/
```

## Deployment

GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) builds the site and deploys it to GitHub Pages on every push to `main`.
