# Personal website

A static site with two pages: [`/research`](https://dendroenydris.github.io/research/) and [`/work`](https://dendroenydris.github.io/work/). The bare address leads to `/research`.

- `src/content.mjs`: all text
- `src/template.mjs`: HTML
- `public/`: CSS, JavaScript and images, copied as they are
- `build.mjs`: writes the site to `dist/`

```sh
npm ci
npm run build   # then open dist/research/index.html
npm run check   # build, validate the HTML, test accessibility in Chrome (WCAG 2.2 AA)
```

Every push to `main` runs the checks and, if they pass, deploys to GitHub Pages.

Fonts: Big Shoulders Display, Courier Prime and Libre Franklin, all under the SIL Open Font License.
