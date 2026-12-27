// Corner shapes follow the system, as in Opensky's other windows.
if (!/Mac/.test(navigator.platform))
  document.documentElement.classList.add("win");
const place = (el, left, top, width, height) =>
  Object.assign(el.style, {
    left: left + "px",
    top: top + "px",
    width: width + "px",
    height: height + "px",
  });
function add(action) {
  const el = document.createElement("div");
  el.className = "mark " + action;
  document.body.append(el);
  return el;
}
// A box stands a little outside its target, but never off the screen.
function drawBox(el, x, y, w, h) {
  const edge = 4;
  const left = Math.max(edge, x - 10);
  const top = Math.max(edge, y - 10);
  const right = Math.min(innerWidth - edge, x + w + 10);
  const bottom = Math.min(innerHeight - edge, y + h + 10);
  place(el, left, top, Math.max(0, right - left), Math.max(0, bottom - top));
}
function drawLine(el, x, y, w, h) {
  place(el, x, y, w, h);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.innerHTML = '<line x2="100%" y2="100%"/>';
  el.append(svg);
}
sky.on("clear", () => document.body.replaceChildren());
sky.on("mark", (s) => {
  if (s.action === "pointer") {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const tip = add("pointer");
    tip.innerHTML =
      '<svg viewBox="0 0 26 30" width="26" height="30"><path d="M3 2L23 16 14 17 10 27Z" fill="#18e62f" stroke="#ffffff" stroke-linejoin="round" stroke-width="2"/></svg>';
    place(tip, -3, -2, 26, 30);
    tip.animate(
      s.path.map((p) => ({
        transform: "translate(" + p.x + "px," + p.y + "px)",
      })),
      { duration: s.duration, fill: "forwards" },
    );
    return;
  }
  if (s.action === "pulse") {
    const ring = add("pulse");
    place(ring, s.x - 24, s.y - 24, 48, 48);
    ring.animate(
      [
        { transform: "scale(.32)", opacity: 1 },
        { transform: "scale(1.35)", opacity: 0 },
      ],
      { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    ).onfinish = () => ring.remove();
    const outer = add("pulse-outer");
    place(outer, s.x - 30, s.y - 30, 60, 60);
    outer.animate(
      [
        { transform: "scale(.25)", opacity: 0.7 },
        { transform: "scale(1.6)", opacity: 0 },
      ],
      { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    ).onfinish = () => outer.remove();
    return;
  }
  if (s.action === "numbers") {
    document.body.replaceChildren();
    for (const [i, { x, y }] of s.points.entries()) {
      const badge = add("number");
      badge.style.left = x + "px";
      badge.style.top = y + "px";
      badge.textContent = String(i + 1);
    }
    return;
  }
  const el = add(s.action);
  const x = (s.x * innerWidth) / 1000;
  const y = (s.y * innerHeight) / 1000;
  if (s.action === "label") {
    place(el, x, y, 0, 0);
    return placeLabel(el, s);
  }
  const w = ((s.w || 0) * innerWidth) / 1000;
  const h = ((s.h || 0) * innerHeight) / 1000;
  if (s.action === "line") drawLine(el, x, y, w, h);
  else drawBox(el, x, y, w, h);
  if (s.text) placeCaption(el, s.text);
});
