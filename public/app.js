// projects.js की लिस्ट से पेज बनाता है।
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids.filter(Boolean));
  return n;
};
const list = (items) => el("ul", {}, ...items.map((t) => el("li", { textContent: t })));

const offNote = (p) => p.off && el("p", { className: "off" },
  el("strong", { textContent: "सर्वर जुड़ने पर चलेंगे: " }), p.off.join(", "));

for (const p of window.PROJECTS) {
  const chip = el("a", { href: "#" + p.id, textContent: p.name });
  const tile = el("section", { id: p.id, className: `tile ${p.size} ${p.shot ? p.kind : "plain"}` });
  for (const n of [chip, tile]) {
    n.style.setProperty("--bg", p.bg);
    n.style.setProperty("--ink", p.ink);
  }
  document.getElementById("index").append(chip);

  const action = p.link
    ? el("a", { className: "open", href: p.link, target: "_blank", rel: "noopener", textContent: p.button || "ऐप खोलें", ariaLabel: `${p.name}: ${p.button || "ऐप खोलें"}` })
    : el("p", { className: "note", textContent: p.note });
  const more = p.more && el("details", {}, el("summary", { textContent: "और फ़ीचर" }), list(p.more));

  tile.append(el("div", { className: "text" },
    el("h2", { textContent: p.name }), el("p", { className: "line", textContent: p.line }),
    list(p.features), more, offNote(p), action));
  if (p.shot) {
    const wide = p.kind === "wide";
    tile.append(el("div", { className: "shot" }, el("img", {
      src: `shots/${p.shot}.webp`, alt: `${p.name} का स्क्रीनशॉट`, loading: "lazy",
      width: wide ? 1200 : 640, height: wide ? 750 : 1280 })));
  }
  document.getElementById("wall").append(tile);
}
// टाइलें बनने के बाद ही #astro जैसा सीधा पता सही जगह पहुँचता है
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
