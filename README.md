# mihretf.github.io

Personal portfolio of **Mihret Fekadu**, a Computer Science student at Addis Ababa University working toward research on large language models for low-resource languages.

Live site: <https://mihretf.github.io/>

Built with React 19, Vite, and React Router. Icons come from `lucide-react`, and project READMEs are rendered with `react-markdown`.

## Editing content

All site content lives in [`src/data/siteData.js`](src/data/siteData.js):

| Export | What it controls |
| --- | --- |
| `profile` | Name, nickname, role, contact links, and research interests |
| `projects` | The project rows on the home page (in list order), each project's detail page, and the README it loads from GitHub. Each project has an `image` (dark theme) and an `imageLight` (light theme) illustration, plus a `category` label that is not currently shown. Projects without a public repository leave out `links.github` and `links.readme`, and their buttons are hidden |
| `milestones` | The milestones timeline on the home page: what is happening now and what comes next |
| `personalDetails` | Education, work, skills, and interests in the About section |

Contact links in `profile.links` that are left empty (`''`) are hidden automatically, in the header and footer.

The site is a single page ([`src/pages/HomePage.jsx`](src/pages/HomePage.jsx)) plus a detail page and a README page for each project. Old links to `/about`, `/projects` and `/contact` redirect to the matching section of the home page.

## Design system

The layout is one calm 800px column with small, muted type, inspired by robi.work. It is dark by default (deep charcoal), with warm gold and sky blue used only as accents: the name underlines, the milestones line, the main button and hover states. A light theme is available from the sun/moon button at the top right. The visitor's choice is saved in `localStorage` and applied before the page paints, so there is no flash of the wrong theme.

- **Tokens** (colours, radii, shadows, fonts) are CSS variables in [`src/index.css`](src/index.css). Shared tokens sit in `:root`, and each theme overrides the rest under `html[data-theme='dark']` and `html[data-theme='light']`.
- **Component styles** are in [`src/App.css`](src/App.css).
- **Type**: Playfair Display for the name, titles and quotes, Inter (15px base) for everything else.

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
