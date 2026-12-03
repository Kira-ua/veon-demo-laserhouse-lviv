// After `astro build`: make asset paths in dist/ relative, so dist/index.html also opens from disk (file://)
// for the studio review screenshots. Only root paths "/_astro/…" are touched; a build with --base /<repo>/ is left as is.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = new URL("../dist/", import.meta.url);
const html = new URL("index.html", dist);
if (existsSync(html)) {
  const src = readFileSync(html, "utf8");
  writeFileSync(html, src.replace(/(^|[\s"'(,=])\/_astro\//g, "$1./_astro/"));
}
const astroDir = new URL("_astro/", dist);
if (existsSync(astroDir)) {
  for (const f of readdirSync(astroDir).filter((n) => n.endsWith(".css"))) {
    const p = join(astroDir.pathname.replace(/^\/([A-Za-z]:)/, "$1"), f);
    const css = readFileSync(p, "utf8");
    writeFileSync(p, css.replace(/url\((["']?)\/_astro\//g, "url($1./"));
  }
}
