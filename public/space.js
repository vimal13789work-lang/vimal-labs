// 3D के दो व्यू: घेरा और सीढ़ी। खींचकर, तीर वाले बटन से या नीचे की डायल से घुमाइए।
(() => {
  const P = window.PROJECTS, N = P.length;
  const $ = (id) => document.getElementById(id);
  const space = $("space"), stage = $("stage"), hud = $("hud"), dial = $("dial"), floor = $("floor");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const STEP = Math.PI / 6.4;
  let pos = 0, goal = 0, shown = -1, running = false, tilt = 0, tiltGoal = 0, tower = false;

  const mod = (i) => ((i % N) + N) % N;
  const near = (i) => { const d = mod(i - pos); return d > N / 2 ? d - N : d; };
  const rgb = (hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));
  const GLOW = P.map((p) => rgb(p.glow));

  /* ---- स्क्रीनें और डायल ---- */
  const cards = P.map((p, i) => {
    const face = el("span", { className: "face" });
    face.append(p.shot ? el("img", { src: `shots/${p.shot}.webp`, alt: "", draggable: false }) : el("span", { textContent: p.name }), ...(p.shot ? [] : p.features.map((t) => el("small", { textContent: t }))));
    const card = el("button", { type: "button", tabIndex: -1, className: `card ${p.shot ? p.kind : "plain"}`, ariaLabel: p.name }, face);
    card.style.cssText = `--c:${p.glow};--bg:${p.bg};--ink:${p.ink}`;
    card.onclick = () => { if (moved) return; near(i) && Math.abs(near(i)) > .3 ? go(i) : openInfo(p); };
    stage.append(card);
    const tick = el("button", { type: "button", title: p.name, ariaLabel: p.name });
    tick.style.setProperty("--c", p.glow);
    tick.onclick = () => go(i);
    dial.append(tick);
    return card;
  });

  const hint = $("hint");
  const used = () => hint.classList.add("gone");
  function go(i) { goal = Math.round(pos + near(i)); used(); wake(); }
  const step = (by) => { goal = Math.round(goal) + by; used(); wake(); };
  $("prev").onclick = () => step(-1);
  $("next").onclick = () => step(1);

  /* ---- लिखाई ---- */
  const stats = (p) => el("dl", { className: "stats" }, ...p.stats.map(([n, t]) =>
    el("div", {}, el("dt", { textContent: t }), el("dd", { textContent: n }))));
  const openLink = (p, quiet) => el("a", { className: "act" + (quiet ? " quiet" : ""), href: p.link, target: "_blank", rel: "noopener", textContent: p.button || "ऐप खोलें" });
  const mainAct = (p) => {
    if (!p.link) return null;
    if (!p.embed) return openLink(p);
    return el("button", { type: "button", className: "act", textContent: "यहीं चलाएँ", onclick: () => openLive(p) });
  };

  function show(i) {
    const p = P[i];
    space.style.setProperty("--glow", p.glow);
    hud.style.setProperty("--from", Math.sign(goal - pos) || 0);
    hud.replaceChildren(el("div", {}, el("p", { className: "count", textContent: `${i + 1} / ${N}` }), el("h2", { textContent: p.name }), el("p", { className: "line", textContent: p.line }), stats(p),
      el("div", { className: "acts" }, mainAct(p), el("button", { type: "button", className: "act quiet", textContent: "पूरी जानकारी", onclick: () => openInfo(p) }))));
    [...dial.children].forEach((t, k) => t.setAttribute("aria-current", k === i));
    shown = i;
  }

  function openInfo(p) {
    const d = $("info");
    d.style.cssText = `--bg:${p.bg};--ink:${p.ink}`;
    const readme = p.readme && el("a", { className: "act quiet", href: p.readme, target: "_blank", rel: "noopener", textContent: "README पढ़ें" });
    d.replaceChildren(...[
      el("button", { type: "button", className: "close", textContent: "बंद करें", onclick: () => d.close() }),
      el("h2", { textContent: p.name }), el("p", { className: "line", textContent: p.line }), stats(p),
      el("h3", { textContent: "फ़ीचर" }), list([...p.features, ...(p.more || [])]),
      p.off && el("h3", { textContent: "सर्वर जुड़ने पर चलेंगे" }), p.off && list(p.off),
      el("h3", { textContent: "किससे बना है" }), el("p", { textContent: p.tech.join(", ") }),
      p.note && el("p", { className: "note", textContent: p.note }),
      el("div", { className: "acts" }, p.link && openLink(p), readme),
    ].filter(Boolean));
    d.showModal();
    d.scrollTop = 0;
  }

  function openLive(p) {
    const d = $("live");
    d.className = p.kind;
    d.replaceChildren(
      el("header", {}, el("strong", { textContent: p.name }),
        el("a", { href: p.link, target: "_blank", rel: "noopener", textContent: "अलग टैब में" }),
        el("button", { type: "button", className: "close", textContent: "बंद करें", onclick: () => d.close() })),
      el("iframe", { src: p.link, title: p.name, allow: "camera; microphone; accelerometer; gyroscope; magnetometer; geolocation; fullscreen; autoplay; clipboard-write" }));
    d.showModal();
  }
  $("live").addEventListener("close", () => { $("live").replaceChildren(); wake(); });
  $("info").addEventListener("close", () => wake());
  $("info").addEventListener("click", (e) => { if (e.target === $("info")) { const r = $("info").getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) $("info").close(); } });

  /* ---- घुमाना ---- */
  let grab = null, moved = false;
  const reach = () => Math.min(innerWidth * .55, 420);
  // घेरा बाएँ-दाएँ खिंचता है, सीढ़ी ऊपर-नीचे
  const along = (e) => (tower ? e.clientY : e.clientX);
  stage.addEventListener("pointerdown", (e) => { grab = { x: along(e), from: goal, t: e.timeStamp }; moved = false; });
  addEventListener("pointermove", (e) => {
    if (!grab) return;
    const dx = along(e) - grab.x;
    if (Math.abs(dx) > 7) moved = true;
    if (moved) { goal = grab.from - dx / (tower ? reach() * .6 : reach()); used(); wake(); }
  });
  const drop = (e) => {
    if (!grab) return;
    const dx = along(e) - grab.x, speed = dx / Math.max(1, e.timeStamp - grab.t);
    if (moved) {
      goal = Math.round(goal - speed * .45);
      if (goal === grab.from && Math.abs(dx) > 40) goal -= Math.sign(dx); // छोटा स्वाइप भी एक कदम
    }
    grab = null; wake();
  };
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", () => { if (grab) { grab = null; goal = Math.round(goal); wake(); } });
  let wheelAt = 0;
  space.addEventListener("wheel", (e) => {
    const by = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(by) < 8 || e.timeStamp - wheelAt < 220 || e.ctrlKey) return;
    wheelAt = e.timeStamp; step(Math.sign(by));
  }, { passive: true });
  addEventListener("keydown", (e) => {
    if (space.hidden || document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1); }
    if (e.key === "Home") go(0);
    if (e.key === "End") go(N - 1);
    if (e.key === "Enter" && e.target === document.body) openInfo(P[mod(Math.round(goal))]);
  });
  // फ़ोन झुकाने पर घेरा हल्का सा घूमता है
  addEventListener("deviceorientation", (e) => { if (e.gamma != null && !calm.matches) tiltGoal = Math.max(-.3, Math.min(.3, e.gamma / 90)); });

  /* ---- ज़मीन और रोशनी ---- */
  const g = floor.getContext("2d");
  let W = 0, H = 0;
  function size() {
    const r = Math.min(devicePixelRatio || 1, 1.5);
    W = space.clientWidth; H = space.clientHeight;
    floor.width = W * r; floor.height = H * r;
    g.setTransform(r, 0, 0, r, 0, 0);
  }
  function paint(t, at) {
    const a = GLOW[mod(Math.floor(at))], b = GLOW[mod(Math.floor(at) + 1)], k = at - Math.floor(at);
    const c = a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(",");
    const desk = W >= 900, cx = W * (desk ? .69 : .5), sky = H * (desk ? .52 : .36);
    g.fillStyle = "#05060d"; g.fillRect(0, 0, W, H);
    const light = g.createRadialGradient(cx, sky, 0, cx, sky, Math.max(W, H) * .75);
    light.addColorStop(0, `rgba(${c},.42)`); light.addColorStop(.45, `rgba(${c},.13)`); light.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = light; g.fillRect(0, 0, W, H);
    g.fillStyle = `rgb(${c})`;
    const slide = (at * 3) % 1, cols = desk ? 34 : 18;
    for (let z = 1; z < 24; z++) {
      const near = 1 / (1 + (24 - z) * .16), y0 = sky + (H - sky) * near * 1.05;
      for (let x = -cols; x <= cols; x++) {
        const wx = x - slide, wave = Math.sin((x - Math.floor(at * 3)) * .55 + z * .4 + t) * 16 * near;
        const px = cx + wx * 74 * near, r = 5.5 * near;
        if (px < -5 || px > W + 5) continue;
        g.globalAlpha = near * .75;
        g.fillRect(px, y0 + wave, r, r);
      }
    }
    g.globalAlpha = 1;
  }

  /* ---- हर फ़्रेम ---- */
  let last = 0;
  function frame(now) {
    if (space.hidden || document.hidden || document.querySelector("dialog[open]")) { running = false; return; }
    const dt = Math.min(50, now - last || 16); last = now;
    pos = calm.matches && !grab ? goal : pos + (goal - pos) * (1 - Math.exp(-dt / 110));
    if (Math.abs(goal - pos) < .0005) pos = goal;
    tilt += (tiltGoal - tilt) * .08;
    const R = W >= 900 ? Math.min(W * .56, 860) : Math.max(W * .92, 360);
    cards.forEach((card, i) => {
      const d = near(i) - tilt, far = Math.abs(d);
      card.style.visibility = far > 3.4 ? "hidden" : "visible";
      if (far > 3.4) return;
      const big = 1 + Math.max(0, 1 - far) * .08;
      if (tower) {
        const a = d * .95, r = W >= 900 ? Math.min(W * .17, 280) : W * .34;
        const rise = Math.min(H * .23, 210);
        card.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(a) * r}px,${d * rise}px,${(Math.cos(a) - 1) * r - far * 140}px) rotateY(${a * .55}rad) scale(${big})`;
      } else {
        const a = d * STEP;
        card.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(a) * R}px,0,${(Math.cos(a) - 1) * R}px) rotateY(${a}rad) scale(${big})`;
      }
      card.style.zIndex = 100 - Math.round(far * 10);
      card.style.setProperty("--dim", Math.min(.9, far * (W >= 900 && d < 0 ? .62 : .34)).toFixed(3));
    });
    const i = mod(Math.round(pos));
    if (i !== shown) show(i);
    paint(calm.matches ? 0 : now / 1400, pos);
    if (calm.matches && pos === goal && !grab) { running = false; return; }
    requestAnimationFrame(frame);
  }
  function wake() { if (!running && !space.hidden) { running = true; last = 0; requestAnimationFrame(frame); } }
  addEventListener("resize", () => { if (!space.hidden) { size(); wake(); } });
  document.addEventListener("visibilitychange", wake);

  /* ---- तीनों व्यू ---- */
  const QUERY = { space: "3d", tower: "tower", wall: "wall" };
  function view(name, save) {
    const on = name !== "wall";
    tower = name === "tower";
    space.hidden = !on; $("page").hidden = on;
    space.classList.toggle("tower", tower);
    hint.textContent = tower ? "ऊपर-नीचे खींचिए, या ‹ › दबाइए" : "बाएँ-दाएँ खींचिए, या ‹ › दबाइए";
    document.body.classList.toggle("in-space", on);
    document.querySelectorAll(".switch button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === name));
    document.querySelector('meta[name="theme-color"]').content = on ? "#05060d" : "#eef0f7";
    if (save) {
      history.replaceState(null, "", "?view=" + QUERY[name]);
      scrollTo(0, 0);
    }
    if (on) { size(); wake(); }
  }
  document.querySelectorAll(".switch button").forEach((b) => { b.onclick = () => view(b.dataset.view, true); });
  // हमेशा 3D से शुरू; #astro जैसा सीधा पता सादे पेज पर ही जाता है
  const asked = new URLSearchParams(location.search).get("view");
  view(asked === "tower" ? "tower" : asked === "wall" || (!asked && location.hash) ? "wall" : "space");
})();
