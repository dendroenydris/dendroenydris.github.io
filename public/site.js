const panel = document.getElementById("panel");
const buttons = [...document.querySelectorAll(".entry button")];
const small = matchMedia("(max-width: 900px)");   // the panel is a sheet at the bottom of the screen
let opener = null;

function show(id) {
  if (!buttons.some(b => b.dataset.id === id)) return;
  for (const b of buttons) {
    if (b.dataset.id === id) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  }
  for (const a of panel.querySelectorAll("article")) a.hidden = a.id !== `p-${id}`;
  panel.scrollTop = 0;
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

// the research interests move as one line, unless the reader prefers no motion
const line = document.querySelector(".interests");
if (line && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const copy = line.firstElementChild.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  line.append(copy);
  line.classList.add("moving");
  const pause = document.querySelector(".pause");
  pause.hidden = false;
  pause.addEventListener("click", () => pause.setAttribute("aria-pressed", line.classList.toggle("paused")));
}
