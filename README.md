# pc2468.github.io

Source of my homepage, **[pc2468.github.io](https://pc2468.github.io)**: what I study, lab work, projects, photography and TikZ figures.

It is a static [Astro](https://astro.build) site, set in Computer Modern to look like a LaTeX paper. Figure 1 is a live N-body simulation: leapfrog time stepping, softened gravity, G = 1. Nothing is loaded from other servers.

## Run it

Needs Node 24.

```bash
npm ci
npm run dev      # local preview at http://localhost:4321
npm run build    # writes dist/
npm test         # checks the physics behind Figure 1 and the background
```

Every push to `main` is built and published by [`deploy.yml`](.github/workflows/deploy.yml).

## Change something

| What | Where |
| --- | --- |
| Intro text | `src/pages/index.astro` |
| CV page | `src/pages/cv.astro`; the PDF is `public/Pc_Msc_Cv.pdf` |
| Projects, labs, education, links | `src/data/site.ts` |
| Photos | Run the script in [Photography](https://github.com/pc2468/Photography); it writes `public/photos/` and `src/data/photos.json` |
| TikZ figures | Build them in [LaTeX/tikz](https://github.com/pc2468/LaTeX/tree/main/tikz), copy the SVG to `public/figures/`, add a line in `site.ts` |
| N-body figure | Physics in `src/lib/nbody.ts`, drawing in `src/components/NBody.astro` |
| Colours | Greys and one accent, at the top of `src/styles/global.css` |
| Background | Physics in `src/lib/zeldovich.ts`, drawing in `src/components/Background.astro` |
| Colours and type | `src/styles/global.css` |

## Licence

The code is under the [MIT licence](LICENSE). The photos are mine; please ask before reusing them. The TikZ figures are redrawn from reference images whose original sources I do not know.

The font files are a subset of [New Computer Modern](https://ctan.org/pkg/newcomputermodern) by Antonis Tsolomitis, under the GUST Font License.

An earlier version was based on [my-portfolio](https://github.com/rishikesh2003/my-portfolio) by Rishikesh S.
