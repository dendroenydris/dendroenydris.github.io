const panel = document.getElementById("panel");
const buttons = [...document.querySelectorAll(".entry button")];
const small = matchMedia("(max-width: 900px)");   // the panel is a sheet at the bottom of the screen
let opener = null;

// the two directions of the research introduction
const tabs = [...document.querySelectorAll(".tabs button")];
function choose(tab) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).classList.toggle("off", !on);
  }
}
for (const t of tabs) {
  t.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") choose(t); });
  t.addEventListener("click", () => choose(t));
  t.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const other = tabs.find(x => x !== t);
    choose(other);
    other.focus();
  });
}

// a selected project marks its fields and brings up its direction
function relate(id) {
  let direction;
  for (const f of document.querySelectorAll(".fields span")) {
    const hit = f.dataset.projects.split(" ").includes(id);
    f.classList.toggle("hit", hit);
    if (hit) direction ??= f.closest("[role=tabpanel]");
  }
  if (!direction) return;
  // in a narrow window the introduction changes its height: keep the list where it is
  const list = document.querySelector(".entries");
  const before = list.getBoundingClientRect().top;
  choose(tabs.find(t => t.getAttribute("aria-controls") === direction.id));
  scrollBy({ top: list.getBoundingClientRect().top - before, behavior: "instant" });
}

// one row of the page is marked at a time: a project, or a publication, a degree or a job
const rows = [...document.querySelectorAll(".row")];
const first = buttons.find(b => b.hasAttribute("aria-current")).dataset.id;

function display(id) {
  for (const a of panel.querySelectorAll("article")) {
    if (a.id === `p-${id}` && a.hidden) panel.scrollTop = 0;
    a.hidden = a.id !== `p-${id}`;
  }
}

function show(id) {
  if (!buttons.some(b => b.dataset.id === id)) return;
  for (const b of buttons) {
    if (b.dataset.id === id) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  }
  for (const r of rows) r.classList.remove("on");
  display(id);
  relate(id);
}

// the other rows have no page of their own: the panel goes back to the first project
function mark(row) {
  for (const b of buttons) b.removeAttribute("aria-current");
  for (const r of rows) r.classList.toggle("on", r === row);
  display(first);
  relate(row.dataset.id);
}
for (const r of rows) {
  r.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") mark(r); });
  r.addEventListener("click", () => mark(r));
  r.addEventListener("focusin", () => mark(r));
}

function close() {
  panel.classList.remove("open");
  opener?.focus();
  opener = null;
}

for (const b of buttons) {
  const preview = () => { if (!small.matches) show(b.dataset.id); };
  b.closest(".entry").addEventListener("mouseenter", preview);
  b.addEventListener("focus", preview);
  b.addEventListener("click", () => {
    show(b.dataset.id);
    opener = b;
    panel.classList.add("open");
    panel.focus({ preventScroll: true });
  });
}
panel.querySelector(".close").addEventListener("click", close);
document.addEventListener("keydown", e => { if (e.key === "Escape" && opener) close(); });

const more = document.querySelector(".more");
more?.addEventListener("click", () => more.setAttribute("aria-expanded", more.getAttribute("aria-expanded") !== "true"));

// ?p=<id> opens the page on one project
show(new URLSearchParams(location.search).get("p"));
// fetch the other images once the page is ready, so that they do not flash in on hover
addEventListener("load", () => { for (const i of panel.querySelectorAll("img")) i.loading = "eager"; });
