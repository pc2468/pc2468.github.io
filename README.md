# pc2468.github.io

Source of my homepage, **[pc2468.github.io](https://pc2468.github.io)**: what I study, lab work and projects, plus a page for hobbies.

It is a static [Astro](https://astro.build) site with plain CSS. The only JavaScript is the photo viewer, and nothing is loaded from other servers.

## Run it

Needs Node 24.

```bash
npm ci
npm run dev      # local preview at http://localhost:4321
npm run build    # writes dist/
```

Every push to `main` is built and published by [`deploy.yml`](.github/workflows/deploy.yml).

## Change something

| What | Where |
| --- | --- |
| Text, projects, education, links | `src/data/site.ts` |
| Photos | Run the script in [Photography](https://github.com/pc2468/Photography); it writes `public/photos/` and `src/data/photos.json` |
| TikZ figures | Build them in [LaTeX/tikz](https://github.com/pc2468/LaTeX/tree/main/tikz), copy the SVG to `public/figures/`, add a line in `site.ts` |
| Header image | `scripts/cosmic_web.py` in [pc2468](https://github.com/pc2468/pc2468), then copy it to `public/` |
| Colours and type | `src/styles/global.css` |

## Licence

The code is under the [MIT licence](LICENSE). The photos are mine; please ask before reusing them. The TikZ figures are redrawn from reference images whose original sources I do not know.

An earlier version was based on [my-portfolio](https://github.com/rishikesh2003/my-portfolio) by Rishikesh S.
