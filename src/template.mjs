import { SITE } from "./content.mjs";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const byId = Object.fromEntries(SITE.projects.map(p => [p.id, p]));
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// role="list": VoiceOver in Safari drops the list semantics of lists without bullets
const list = (cls, items) => `<ul class="${cls}" role="list">\n${items.join("\n")}\n</ul>`;

// "Jul 2024 – Jun 2025"
function span({ from, to, label }) {
  if (label) return label;
  const [y1, m1] = from.split("-");
  if (to === null) return `${MON[m1 - 1]} ${y1} – now`;
  const [y2, m2] = to.split("-");
  return y1 === y2 ? `${MON[m1 - 1]} – ${MON[m2 - 1]} ${y2}` : `${MON[m1 - 1]} ${y1} – ${MON[m2 - 1]} ${y2}`;
}

// Large years with the months below them. A period across years shows both years, each above its own month.
function date(p) {
  const year = d => d.slice(0, 4), month = d => MON[d.slice(5) - 1];
  const parts = p.label ? [[year(p.from), p.label.split(" ")[0]]]
    : p.to === null ? [[year(p.from), month(p.from)], ["now", ""]]
    : year(p.from) === year(p.to) ? [[year(p.from), `${month(p.from)}–${month(p.to)}`]]
    : [[year(p.from), month(p.from)], [year(p.to), month(p.to)]];
  return `<span class="date"><span aria-hidden="true">${parts.map(([y, m]) => `<span><b>${y}</b>${m}</span>`).join("")}</span><span class="sr-only">${span(p).replace("–", "to")}</span></span>`;
}

const KIND = { "Journal article": "article", "Preprint": "preprint", "M.Sc. thesis": "thesis", "B.Sc. project": "project", "Research project": "project" };
const kindOf = p => KIND[p.what] ?? (p.what.includes("Qenergy") ? "production" : "software");
const authors = a => esc(a).replace("Xue, Y.", "<b>Xue, Y.</b>");
const etAl = a => { const n = a.split(/(?<=\.), /); return n.length > 5 ? n.slice(0, 2).join(", ") + ", et al." : a; };
const link = ([text, url], about) => `<a href="${esc(url)}">${text}<span class="sr-only"> for ${esc(about)}</span></a>`;

const section = (id, title, body) => `<section class="block" aria-labelledby="${id}">\n<h2 id="${id}">${title}</h2>\n${body}\n</section>`;

const entry = (p, current) => `<li class="entry">
${date(p)}
<h3><button type="button" data-id="${p.id}" aria-controls="panel"${p.id === current ? ' aria-current="true"' : ""}>${esc(p.title)}</button></h3>
<span class="kind">${kindOf(p)}</span>
<span class="focus">${esc(p.tags)}</span>
</li>`;
const projects = (kind, title, current) =>
  section(kind, title, list("entries", SITE.projects.filter(p => p.kind === kind).map(p => entry(p, current))));

const job = c => `<li class="row">${date(c)}<span><span class="role">${esc(c.role)}</span>${esc(c.org)}</span></li>`;
const education = () => section("education", "Education", list("cv", SITE.cv.filter(c => c.edu).map(job)));
function experience(shown = Infinity) {
  const jobs = SITE.cv.filter(c => !c.edu).map(job);
  if (jobs.length <= shown) return section("experience", "Experience", list("cv", jobs));
  const button = `<button type="button" class="more" aria-expanded="false" aria-controls="earlier">Experience<span class="sr-only">, earlier roles</span></button>`;
  return section("experience", button, `${list("cv", jobs.slice(0, shown))}\n<div class="fold" id="earlier">${list("cv", jobs.slice(shown))}</div>`);
}

// an introduction is one sentence, or a lead with two directions to switch between
const introText = intro => typeof intro === "string" ? intro
  : `${intro.lead} ${intro.directions.map(d => d.name).join(" and ")}. ${intro.directions.map(d => d.question).join(" ")}`;
const introduction = (intro, current) => {
  if (typeof intro === "string") return `<p class="intro">${esc(intro)}</p>`;
  const { lead, directions, related } = intro;
  const on = directions.find(d => d.fields.some(x => related[current].includes(x)));
  const field = x => {
    const projects = Object.keys(related).filter(id => related[id].includes(x));
    return `<span data-projects="${projects.join(" ")}"${projects.includes(current) ? ' class="hit"' : ""}>${esc(x)}</span>`;
  };
  return `<div class="directions">
<p class="lead" id="lead">${esc(lead)}</p>
<div class="tabs" role="tablist" aria-labelledby="lead">
${directions.map(d => `<button type="button" role="tab" id="t-${d.id}" aria-controls="d-${d.id}" aria-selected="${d === on}"${d === on ? "" : ' tabindex="-1"'}>${esc(d.name)}</button>`).join('\n<span aria-hidden="true">and</span>\n')}
</div>
<div class="answers">
${directions.map(d => `<div role="tabpanel" id="d-${d.id}" aria-labelledby="t-${d.id}"${d === on ? "" : ' class="off"'}>
<p class="question">${esc(d.question)}</p>
<p class="fields">${d.fields.map(field).join(", ")}</p>
</div>`).join("\n")}
</div>
</div>`;
};

const publications = withAuthors => section("publications", "Publications", list("pubs", SITE.publications.map(u => {
  const p = byId[u.id];
  return `<li class="row" data-id="${u.id}"><span class="year">${u.year}</span><div><h3>${esc(p.title)}</h3><p>${withAuthors ? authors(etAl(p.authors)) + " " : ""}<cite>${esc(u.venue)}</cite>${esc(u.rest)} ${p.links.map(l => link(l, p.title)).join(" ")}</p></div></li>`;
})));

const detail = (p, current) => `<article id="p-${p.id}"${p.id === current ? "" : " hidden"}>
<div class="plate"><img src="../plates/${p.id}.png" width="1000" height="625" alt=""${p.id === current ? "" : ' loading="lazy"'}></div>
<p class="meta">${span(p)} · ${esc(p.what)}${p.where ? `<br>${esc(p.where)}` : ""}</p>
<h3>${esc(p.title)}</h3>
<p>${esc(p.text)}</p>${p.authors ? `\n<p class="authors">${authors(p.authors)}</p>` : ""}${p.links.length ? `\n<p class="links">${p.links.map(l => link(l, p.title)).join(" ")}</p>` : ""}
</article>`;

const VIEWS = {
  academic: {
    path: "research", title: "Yuxin Xue, machine learning research", intro: SITE.introResearch, current: "thesis", paper: "#f7f6f1",
    body: c => [projects("research", "Research", c), projects("engineering", "Engineering", c), publications(true), education(), experience()],
  },
  work: {
    path: "work", title: "Yuxin Xue, AI engineer", intro: SITE.introWork, current: "extract", paper: "#dcdfe0",
    body: c => [experience(2), projects("engineering", "Engineering", c), education(), projects("research", "Research", c), publications(false)],
  },
};

// the bare address leads to the research page
const home = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=research/">
<title>${SITE.name}</title>
<link rel="canonical" href="research/">
</head>
<body>
<main><h1>${SITE.name}</h1><p><a href="research/">Research</a></p></main>
</body>
</html>
`;

export function pages(siteUrl) {
  const views = Object.entries(VIEWS).map(([view, v]) => {
    const url = siteUrl && `${siteUrl.replace(/\/$/, "")}/${v.path}/`;
    // the panel starts with the current project, so that it also comes first without JavaScript
    const details = [byId[v.current], ...SITE.projects.filter(p => p.id !== v.current)];
    return [`${v.path}/index.html`, `<!DOCTYPE html>
<html lang="en" data-view="${view}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${v.title}</title>
<meta name="description" content="${esc(introText(v.intro))}">
<meta name="theme-color" content="${v.paper}">
<meta property="og:type" content="website">
<meta property="og:title" content="${v.title}">
<meta property="og:description" content="${esc(introText(v.intro))}">${url ? `
<meta property="og:url" content="${url}">
<link rel="canonical" href="${url}">` : ""}
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="preload" href="../fonts/big-shoulders-display-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../style.css">
<noscript><link rel="stylesheet" href="../noscript.css"></noscript>
<script type="module" src="../site.js"></script>
</head>
<body>
<header class="rail"><h1>${SITE.name}</h1></header>
<main>
${introduction(v.intro, v.current)}
${v.body(v.current).join("\n")}
<section class="contact" aria-label="Contact">
<a class="mail" href="mailto:${SITE.email}">${SITE.email}</a>
<a href="${SITE.github}">GitHub</a>
<a href="${SITE.linkedin}">LinkedIn</a>
</section>
</main>
<aside id="panel" aria-label="Project details" tabindex="0">
<button class="close" type="button">close</button>
${details.map(p => detail(p, v.current)).join("\n")}
</aside>
</body>
</html>
`];
  });
  return [["index.html", home], ...views];
}
