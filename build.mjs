// Run with Node.js. The checked-in HTML is served directly by GitHub Pages.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { experience, skills } from "./profile.mjs";
import { projects } from "./projects.mjs";

process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const domain = "https://olivialiu.me";
const linkedin = "https://www.linkedin.com/in/oliviaLiu";
const email = "tl3393@columbia.edu";
const views = {
  all: {
    label: "All work", role: "Finance, risk & data analyst",
    intro: "I build financial models and reporting tools to help teams track spending and assess risk. My background combines enterprise risk management and information systems."
  },
  biz: {
    label: "Business analysis", role: "Business analyst", pdf: "Business",
    intro: "I turn client requests into testable requirements. At E Fund, I automated the processing of 70,000+ fund reports, cutting turnaround from 20 days to two.",
    work: ["mycelium", "bevobnb"]
  },
  finance: {
    label: "Finance", role: "Financial analyst", pdf: "Finance",
    intro: "I compare investments and build valuation models. At E Fund, I tracked how ten fund managers invested their own capital across five years of disclosures.",
    work: ["nvidia", "global-payments"]
  },
  fpa: {
    label: "FP&A", role: "FP&A analyst", pdf: "FPA",
    intro: "I compare actual spending with budgets and forecasts. At Pronghorn, I mapped general ledger accounts across four departments to explain monthly variances.",
    work: ["nvidia", "global-payments"]
  },
  risk: {
    label: "Risk", role: "Risk analyst", pdf: "Risk",
    intro: "I trace how operational and financial risks affect cash flow and company value. In a Columbia team project, I modeled 15 scenarios for a payment processor.",
    work: ["global-payments", "nvidia"]
  },
  controls: {
    label: "Risk & Controls", role: "Risk & controls analyst", pdf: "RiskControls",
    intro: "I check financial records against source documents and investigate exceptions. At E Fund, I traced discrepancies in fund disclosures and retested the corrected data.",
    work: ["nvidia", "global-payments"]
  },
  treasury: {
    label: "Treasury", role: "Treasury analyst", pdf: "Treasury",
    intro: "I reconcile transactions and track cash movements. At Pronghorn, I matched monthly expense records across two systems and documented exceptions for finance review.",
    work: ["global-payments", "nvidia"]
  },
  data: {
    label: "Data", role: "Data analyst", pdf: "Data",
    intro: "I use Python and SQL to clean financial records, check data quality and understand customer behavior. At E Fund, I automated work across 70,000+ reports.",
    work: ["bevobnb", "nvidia"]
  }
};

// Cache-bust each PDF independently and preserve the approved download name.
const manifest = JSON.parse(readFileSync("resume/manifest.json", "utf8"));
const roles = Object.values(views).filter(view => view.pdf);
for (const view of roles) {
  const path = "/resume/Olivia-Liu-Resume-" + view.pdf + ".pdf";
  const digest = createHash("sha256").update(readFileSync("." + path)).digest("hex");
  if (digest !== manifest[view.pdf].sha256) throw new Error("Unexpected résumé file: " + path);
  view.url = path + "?v=" + digest.slice(0,12);
  view.download = manifest[view.pdf].download;
}

const esc = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const icon = name => `<span class="icon" aria-hidden="true" style="--icon:url('/assets/icons/${name}.svg')"></span>`;
const link = `<a class="text-link" href="${linkedin}" target="_blank" rel="noopener">LinkedIn ${icon("arrow-up-right")}</a>`;
const resume = style => `
    <button type="button" class="${style}" data-choose aria-haspopup="dialog" aria-controls="resumes" hidden>Résumé ${icon("download")}</button>
    <a class="${style}" data-resume hidden>Résumé ${icon("download")}</a>`;
const fileLinks = roles.map(v => `<a href="${v.url}" download="${esc(v.download)}">${esc(v.label)} ${icon("download")}</a>`).join("\n    ");
const chooser = `
  <dialog id="resumes" aria-labelledby="resume-title">
    <form method="dialog"><button aria-label="Close résumé list">${icon("x")}</button></form>
    <h2 id="resume-title">Choose a résumé</h2>
    <p>Olivia Liu · PDF</p>
    ${fileLinks}
  </dialog>`;
const nav = isCase => `
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast">
    <nav class="wrap nav" aria-label="Primary">
      <a class="logo" data-route href="/#top" aria-label="Olivia Liu, home">OL<span>.</span></a>
      <button class="menu-button" aria-expanded="false" aria-controls="navigation" aria-label="Menu">${icon("menu")}${icon("x")}</button>
      <div id="navigation" class="nav-links">
        <a data-route href="/#projects"${isCase ? ' aria-current="true"' : ''}>Projects</a>
        <a data-route href="/#experience">Experience</a>
        <a data-route href="/#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
      ${resume("button resume")}
    </nav>
  </header>`;
const foot = `
  <footer id="contact">
    <div class="wrap">
      <p class="eyebrow">Contact</p>
      <h2>Let’s talk<span>.</span></h2>
      <p>I’m based in Long Island City and open to analyst roles in New York.</p>
      <div class="contact-links">
        <a class="email text-link" href="mailto:${email}">${email} ${icon("arrow-up-right")}</a>
        <button hidden class="copy" data-copy aria-label="Copy email address" title="Copy email address">${icon("copy")}${icon("check")}</button>
        <span class="sr" data-feedback role="status"></span>
      </div>
      <div class="footline">
        <small>© 2026 Olivia Liu</small>${link}${resume("text-link")}
        <a class="text-link" href="#top">Back to top ${icon("arrow-up")}</a>
      </div>
    </div>
  </footer>`;

function page(project, content) {
  const title = project ? project.name + " | Olivia Liu" : "Olivia Liu | Business, finance, risk & data analyst";
  const description = project?.summary ?? "Explore Olivia Liu’s business analysis, finance, risk and data projects, experience and résumé. Based in New York.";
  const url = domain + (project ? `/projects/${project.slug}/` : "/");
  const image = project ? (project.image || project.slug) + ".webp" : "olivia-liu-600.jpg";
  return `<!doctype html>
<!-- Generated by build.mjs. Edit the source modules, then run node build.mjs. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#fbfaf6">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${domain}/assets/${image}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="${project ? "article" : "website"}">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/dm-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles.css?v=${version}">
  <script type="application/json" id="views">${JSON.stringify(views).replaceAll("<", "\\u003c")}</script>
  <noscript><style>[data-resume]{display:none}.documents{padding:15px;text-align:center}.documents a{display:inline-block;text-decoration:underline;margin:6px}</style></noscript>
  <script defer src="/main.js?v=${version}"></script>
</head>
<body id="top">
  ${nav(!!project)}
  <noscript><div class="documents">Download résumé
    ${fileLinks}
  </div></noscript>
  <main id="main">
    ${content}
  </main>
  ${foot}
  ${chooser}
</body>
</html>
`.replace(/^[ \t]+\n/gm, "");
}

const intro = `
    <section class="intro" aria-labelledby="name">
      <div class="wrap hero">
        <div class="bio">
          <div class="location">${icon("map-pin")} New York, NY <span>Columbia University · M.S. ’26</span></div>
          <h1 id="name">Olivia Liu<span>.</span></h1>
          <p class="role" data-role>${esc(views.all.role)}</p>
          <p class="lede" data-intro>${esc(views.all.intro)}</p>
          <div class="actions">
            <a class="button primary" href="#projects">View projects ${icon("arrow-down")}</a>
            <a class="text-link" href="mailto:${email}">${icon("mail")} Email me</a>
            ${link}
          </div>
        </div>
        <figure class="portrait">
          <img src="/assets/olivia-liu.jpg" srcset="/assets/olivia-liu-600.jpg 600w, /assets/olivia-liu.jpg 1400w" sizes="(max-width: 720px) 52vw, 340px" alt="Olivia Liu" width="1400" height="1400" fetchpriority="high">
        </figure>
      </div>
    </section>`;
const filters = `
      <div class="filters" hidden>
        <div class="wrap filter-content">
          <span id="focus-label" class="small-label">${icon("sliders-horizontal")} Portfolio focus</span>
          <div role="group" aria-labelledby="focus-label" class="options">
            ${Object.entries(views).map(([key,v]) => `<button data-focus="${key}" aria-pressed="${key === "all"}">${esc(v.label)}</button>`).join("\n            ")}
          </div>
          <select aria-labelledby="focus-label" id="focus">
            ${Object.entries(views).map(([key,v]) => `<option value="${key}">${esc(v.label)}</option>`).join("")}
          </select>
          <span class="sr" data-status role="status"></span>
        </div>
      </div>`;
const cover = (p, lazy = true) => `<img src="/assets/${p.image || p.slug}.webp" width="1672" height="941" alt="" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
const card = p => `
        <article data-project="${p.slug}">
          <a class="project" data-route href="/projects/${p.slug}/">
            <div class="cover">${cover(p)}</div>
            <div class="card-info">
              <div class="meta">${esc(p.field)} <span>${p.term}</span></div>
              <h3>${p.name} ${icon("arrow-up-right")}</h3>
              <p>${p.summary}</p>
            </div>
          </a>
        </article>`;
const item = e => `
        <details class="job">
          <summary>
            <span class="dates">${e.dates}</span>
            <span class="employer">${esc(e.org)}</span>
            <span class="position">${esc(e.role)}<span>${e.city}</span></span>
            ${icon("plus")}
          </summary>
          <ul>${e.points.map(([tags,line])=>`<li data-tags="${tags}">${esc(line)}</li>`).join("")}</ul>
        </details>`;
const toggle = (group, label) => `<button class="more text-link" data-expand="${group}" aria-controls="${group}" aria-expanded="false" hidden><span>${label}</span>${icon("plus")}</button>`;
const home = `${intro}
    <section id="projects" aria-labelledby="projects-title">
      ${filters}
      <div class="wrap block">
        <div class="section-head">
          <h2 id="projects-title">Selected projects</h2>
          ${toggle("work-list","All projects")}
        </div>
        <div class="project-grid" id="work-list">
          ${projects.map(card).join("")}
        </div>
      </div>
    </section>
    <section id="experience" class="tinted" aria-labelledby="experience-title">
      <div class="wrap block">
        <div class="section-head">
          <h2 id="experience-title">Experience</h2>
          ${toggle("job-list","All roles")}
        </div>
        <div id="job-list">${experience.map(item).join("")}</div>
      </div>
    </section>
    <section id="education" class="wrap block split" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div>
        <article class="school">
          <div class="meta">February 2026</div>
          <h3>Columbia University</h3>
          <p>M.S. in Enterprise Risk Management</p>
          <p class="muted">Financial and quantitative risk management, value-based ERM and strategic communication.</p>
        </article>
        <article class="school">
          <div class="meta">December 2023</div>
          <h3>University of Texas at Austin</h3>
          <p>B.B.A. in Management Information Systems, McCombs School of Business</p>
          <p class="muted">Dean’s List and University Honors for three semesters. Coursework in database management, predictive analytics, accounting and finance.</p>
        </article>
      </div>
    </section>
    <section id="skills" class="wrap block split" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl>${skills.map(([tags,name,line]) => `<div data-tags="${tags}"><dt>${esc(name)}</dt><dd>${esc(line)}</dd></div>`).join("")}</dl>
    </section>`;

function study(p, next) {
  return `<article class="wrap study" data-study="${p.slug}">
      <script type="application/json" id="catalog">${JSON.stringify(Object.fromEntries(projects.map(item => [item.slug, item.name])))}</script>
      <a class="text-link back" data-route href="/#projects">${icon("arrow-left")} Back to projects</a>
      <header class="study-head">
        <div>
          <p class="eyebrow">${esc(p.field)}</p>
          <h1>${p.name}<span>.</span></h1>
          <p class="study-title">${p.title}</p>
          <p class="muted">${p.context} · ${p.term}</p>
        </div>
        ${cover(p,false)}
      </header>
      <dl class="numbers">${p.stats.map(([value,label])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <div class="story">
        <aside><h2 class="small-label">Methods</h2><p>${esc(p.tools)}</p></aside>
        <div class="prose">
          ${p.sections.map(([title,text])=>`<section><h2>${title}</h2><p>${esc(text)}</p></section>`).join("\n          ")}
          <table>
            <caption>${p.exhibit.caption}</caption>
            <tbody>${p.exhibit.rows.map(([label,val]) => `<tr><th scope="row">${label}</th><td>${val}</td></tr>`).join("")}</tbody>
          </table>
          <p class="muted">${p.note}</p>
        </div>
      </div>
      <nav class="next" aria-label="More projects">
        <a data-route class="text-link" href="/#projects">${icon("arrow-left")} Projects</a>
        <a data-route class="next-link" href="/projects/${next.slug}/"><span class="small-label">Next project</span><span><span data-next>${next.name}</span> ${icon("arrow-right")}</span></a>
      </nav>
    </article>`;
}

// Invalidate CSS and JS together for visitors returning from an application link.
const version = createHash("sha256").update(readFileSync("styles.css")).update(readFileSync("main.js")).digest("hex").slice(0,10);
writeFileSync("index.html", page(null, home));
projects.forEach((project,i) => {
  const dir = "projects/" + project.slug;
  mkdirSync(dir, {recursive:true});
  writeFileSync(dir + "/index.html", page(project,study(project,projects[(i+1)%projects.length])));
});

const paths = ["/", ...projects.map(p => "/projects/" + p.slug + "/")];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => "  <url><loc>" + domain + path + "</loc></url>").join("\n")}
</urlset>
`);
