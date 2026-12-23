// Writes the finished site to dist/. SITE_URL (set by the deploy workflow) fills in the canonical links.
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { pages } from "./src/template.mjs";

const FONTS = {
  "big-shoulders-display": ["latin-900-normal"],
  "courier-prime": ["latin-400-normal", "latin-400-italic", "latin-700-normal"],
  "libre-franklin": ["latin-400-normal", "latin-500-normal", "latin-700-normal"],
};

await rm("dist", { recursive: true, force: true });
await mkdir("dist/fonts", { recursive: true });
await cp("public", "dist", { recursive: true });
for (const [name, files] of Object.entries(FONTS)) {
  const from = `node_modules/@fontsource/${name}`;
  for (const f of files) await cp(`${from}/files/${name}-${f}.woff2`, `dist/fonts/${name}-${f}.woff2`);
  await cp(`${from}/LICENSE`, `dist/fonts/${name}-LICENSE.txt`);
}
for (const [file, html] of pages(process.env.SITE_URL)) {
  await mkdir(dirname(`dist/${file}`), { recursive: true });
  await writeFile(`dist/${file}`, html);
}
