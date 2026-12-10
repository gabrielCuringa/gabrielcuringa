/**
 * After `next build` (npm's postbuild): moves the French export to the site root. The app routes every
 * locale under /[lang], but French is served without a prefix; with no server on GitHub Pages, the
 * files themselves have to sit there. out/fr.html → out/index.html, out/fr.txt → out/index.txt,
 * out/fr/* → out/*, which also makes the French not-found page (out/fr/404.html) the site's 404.html.
 * Then removes what the static site never serves: Next's default not-found page and the source PNGs
 * of the mockups (the pages use the WebP files of public/_optimized).
 */
import { cp, readdir, rename, rm, stat } from "node:fs/promises";
import { join } from "node:path";

const out = "out";
const exists = (path) => stat(path).then(() => true, () => false);

if (!(await exists(join(out, "fr.html")))) {
  throw new Error("finalize-export: out/fr.html is missing; did `next build` export the site?");
}

await rename(join(out, "fr.html"), join(out, "index.html"));
if (await exists(join(out, "fr.txt"))) await rename(join(out, "fr.txt"), join(out, "index.txt"));

const frDir = join(out, "fr");
if (await exists(frDir)) {
  for (const entry of await readdir(frDir)) {
    await cp(join(frDir, entry), join(out, entry), { recursive: true, force: true });
  }
  await rm(frDir, { recursive: true });
}

for (const unused of ["_not-found", "_not-found.html", "_not-found.txt", "realisations"]) {
  await rm(join(out, unused), { recursive: true, force: true });
}

console.log("finalize-export: French moved to the site root, unused files removed.");
