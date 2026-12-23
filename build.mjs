// Writes the finished site to dist/. SITE_URL (set by the deploy workflow) fills in the canonical links.
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pages } from "./src/template.mjs";

const FONTS = {
  "big-shoulders-display": ["latin-900-normal"],
  "courier-prime": ["latin-400-normal", "latin-400-italic", "latin-700-normal"],
  "libre-franklin": ["latin-500-normal"],
};

await rm("dist", { recursive: true, force: true });
await mkdir("dist/fonts", { recursive: true });
await cp("public", "dist", { recursive: true });
for (const [name, files] of Object.entries(FONTS)) {
  const from = `node_modules/@fontsource/${name}`;
  for (const f of files) await cp(`${from}/files/${name}-${f}.woff2`, `dist/fonts/${name}-${f}.woff2`);
  await cp(`${from}/LICENSE`, `dist/fonts/${name}-LICENSE.txt`);
}
// the address of the style and the script changes with their content, so that no browser pairs a new page with an old copy
const stamped = {};
for (const f of ["style.css", "site.js", "noscript.css"]) {
  stamped[f] = `${f}?v=${createHash("sha256").update(await readFile(`public/${f}`)).digest("hex").slice(0, 8)}`;
}
for (const [file, html] of pages(process.env.SITE_URL)) {
  await mkdir(dirname(`dist/${file}`), { recursive: true });
  await writeFile(`dist/${file}`, html.replace(/(?<=")\.\.\/(style\.css|site\.js|noscript\.css)(?=")/g, (_, f) => `../${stamped[f]}`));
}
