import { createHash } from "node:crypto";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { projects } from "./projects.mjs";
import { experience } from "./profile.mjs";

const read = file => readFileSync(new URL(file, import.meta.url), "utf8");
const home = read("index.html");
const views = JSON.parse(home.match(/id="views">(.+?)<\/script>/)[1]);
const pages = new Map([["/", home], ...projects.map(({slug}) => [
  "/projects/" + slug + "/", read("projects/" + slug + "/index.html")
])]);
const origin = "https://" + read("CNAME").trim();

test("shared portfolio and résumé links stay compatible", () => {
  const mapping = {biz:"Business", data:"Data", finance:"Finance", fpa:"FPA", risk:"Risk", controls:"RiskControls", treasury:"Treasury"};
  const manifest = JSON.parse(read("resume/manifest.json"));
  assert.deepEqual(Object.keys(views).sort(), ["all", ...Object.keys(mapping)].sort());
  assert.equal(views.all.pdf, undefined);
  assert.equal(new Set(Object.values(manifest).map(entry => entry.sha256)).size, 7);
  for (const [key, pdf] of Object.entries(mapping)) {
    const view = views[key];
    assert.equal(view.pdf, pdf);
    const file = readFileSync(new URL("resume/Olivia-Liu-Resume-" + pdf + ".pdf", import.meta.url));
    assert.equal(file.subarray(0, 5).toString(), "%PDF-");
    assert.ok(home.includes('data-focus="' + key + '"'));
    const hash = createHash("sha256").update(file).digest("hex");
    assert.equal(hash, manifest[pdf].sha256);
    const sourceName = {FPA:"FP&A", RiskControls:"Risk&Controls"}[pdf] || pdf;
    assert.equal(view.download, "Liu_Olivia_Resume_" + sourceName + ".pdf");
    assert.equal(view.url, "/resume/Olivia-Liu-Resume-" + pdf + ".pdf?v=" + hash.slice(0,12));
    for (const html of pages.values()) {
      const downloadLink = 'href="' + view.url + '" download="' + view.download.replaceAll("&", "&amp;") + '"';
      assert.equal(html.split(downloadLink).length - 1, 2, "dialog and noscript links");
    }
    assert.ok(view.work.length > 0 && view.work.every(slug => pages.has("/projects/" + slug + "/")));
    assert.ok(experience.some(job => job.points.some(([tags]) => tags.split(" ").includes(key))));
  }
  for (const id of ["main","top","projects","experience","education","skills","contact"]) {
    assert.ok(home.includes('id="' + id + '"'));
  }
});

for (const [path, html] of pages) {
  test(path + " metadata, navigation and resources", () => {
    const canonical = origin + path;
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
    assert.ok(read("sitemap.xml").includes("<loc>" + canonical + "</loc>"));
    assert.equal(html.match(/<h1\b/g).length, 1);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size);
    assert.deepEqual(JSON.parse(html.match(/id="views">(.+?)<\/script>/)[1]), views);
    for (const [,ref] of (html + read("styles.css")).matchAll(/(?:href="|src="|url\(["'])([^"']+)/g)) {
      const url = new URL(ref, canonical);
      if (url.origin !== origin) continue;
      if (url.pathname.endsWith("/")) {
        const target = pages.get(url.pathname);
        assert.ok(target, ref);
        if (url.hash) assert.ok(target.includes('id="' + url.hash.slice(1) + '"'), ref);
      } else {
        assert.ok(existsSync(new URL("." + url.pathname, import.meta.url)), ref);
      }
    }
  });
}
