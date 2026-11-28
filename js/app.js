import { SPECIES, CATEGORIES, HABITATS, USES, byId } from "./data.js";
import * as store from "./store.js";
import * as media from "./media.js";

const app = document.getElementById("app");
const ALL_IDS = SPECIES.map((s) => s.id);

// ───────────────────────── helpers ─────────────────────────

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query = ""] = raw.split("?");
  const parts = path.split("/").filter(Boolean);
  return { view: parts[0] || "", arg: parts[1] ? decodeURIComponent(parts[1]) : null, params: new URLSearchParams(query) };
}

function filterSpecies({ cat = "", hab = "", use = "", q = "", status = "" } = {}) {
  const needle = q.trim().toLowerCase();
  return SPECIES.filter((s) => {
    if (cat && s.cat !== cat) return false;
    if (hab && !s.habitats.includes(hab)) return false;
    if (use && !s.uses[use]) return false;
    if (status === "new" && store.isSeen(s.id)) return false;
    if (status === "learning" && (!store.isSeen(s.id) || store.isLearned(s.id))) return false;
    if (status === "learned" && !store.isLearned(s.id)) return false;
    if (status === "due" && !store.isDue(s.id)) return false;
    if (needle) {
      const hay = [s.common, s.sci, s.family, ...s.aka, ...Object.values(s.uses).flat()].join(" ").toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

function masteryLabel(id) {
  const c = store.card(id);
  if (c.box >= store.LEARNED_BOX) return { cls: "learned", text: "Learned" };
  if (c.box > 0 || c.seen > 0) return { cls: "learning", text: "Learning" };
  return { cls: "new", text: "New" };
}

function masteryDots(id) {
  const box = store.card(id).box;
  let dots = "";
  for (let i = 1; i <= store.MAX_BOX; i++) dots += `<i class="${i <= box ? "on" : ""}"></i>`;
  return `<span class="dots" title="Mastery ${box}/${store.MAX_BOX}" aria-label="Mastery ${box} of ${store.MAX_BOX}">${dots}</span>`;
}

// Small emoji row showing which kinds of use a species has.
function useIcons(sp) {
  return Object.entries(USES)
    .filter(([k]) => sp.uses[k])
    .map(([k, u]) => `<span class="use-icon" title="${esc(u.label)}" aria-label="${esc(u.label)}">${u.emoji}</span>`)
    .join("");
}

function cautionHtml(sp, cls = "") {
  return sp.caution ? `<p class="caution ${cls}"><b>⚠ Caution:</b> ${esc(sp.caution)}</p>` : "";
}

// Full "uses" section for the species page.
function usesSection(sp) {
  const blocks = Object.entries(USES)
    .filter(([k]) => sp.uses[k])
    .map(([k, u]) => `
      <div class="use-block use-${k}">
        <h3><span aria-hidden="true">${u.emoji}</span> ${esc(u.heading)}</h3>
        <ul>${sp.uses[k].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`)
    .join("");
  return `
    <section class="uses">
      <h2>Uses</h2>
      ${cautionHtml(sp)}
      <div class="use-grid">${blocks}</div>
      ${sp.uses.medicinal ? `<p class="use-note">Medicinal notes describe traditional and historical uses, not advice. Talk to a doctor before using any plant as medicine.</p>` : ""}
    </section>`;
}

// Compact uses list for flashcard backs and quiz feedback.
function usesCompact(sp) {
  return `<ul class="uses-compact">${Object.entries(USES)
    .filter(([k]) => sp.uses[k])
    .map(([k, u]) => `<li><span aria-hidden="true">${u.emoji}</span> <b>${esc(u.label)}:</b> ${esc(sp.uses[k][0])}</li>`)
    .join("")}</ul>${cautionHtml(sp, "small")}`;
}

// One or two use notes, names hidden, for "uses" flashcards and quiz questions.
function useClue(sp) {
  const notes = shuffle(Object.entries(sp.uses).flatMap(([k, xs]) => xs.map((x) => [k, x]))).slice(0, 2);
  return notes
    .map(([k, x]) => `<p class="use-clue"><span class="eyebrow">${USES[k].emoji} ${esc(USES[k].label)}</span>${esc(redact(x, sp))}</p>`)
    .join("");
}

const LEAF_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16Zm0 0c3-4 6-7 10-10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function photoBox({ id, cls = "", alt = "" }) {
  return `<div class="photo loading ${cls}" data-photo="${esc(id)}" data-alt="${esc(alt)}"><span class="ph">${LEAF_SVG}</span></div>`;
}

/**
 * A self-healing photo gallery mounted into a `.photo` element.
 * Photos can arrive in batches (Wikipedia first, iNaturalist later). If an
 * image fails, its backup URLs are tried, then it is dropped and the next
 * photo is shown. "Photo unavailable" only appears once every source is
 * exhausted.
 */
function createGallery(el, { alt = "", credit = true, size = "src", nav = true, thumbsEl = null, onEmpty = null } = {}) {
  let list = [];
  let i = -1;
  let pending = 0;
  let more = null; // optional lazy loader used only when everything else failed
  let creditOn = credit;
  let currentAlt = alt;
  const seen = new Set();

  el.classList.add("loading", "gallery-photo");
  el.classList.remove("empty");
  el.innerHTML = `<span class="ph">${LEAF_SVG}</span>`;

  const img = new Image();
  img.decoding = "async";
  img.alt = currentAlt;
  const cap = document.createElement("a");
  cap.className = "credit";
  cap.target = "_blank";
  cap.rel = "noopener";
  cap.hidden = true;
  cap.addEventListener("click", (e) => e.stopPropagation());

  let prevBtn, nextBtn, dots;
  if (nav) {
    prevBtn = Object.assign(document.createElement("button"), { type: "button", className: "gal-btn prev", innerHTML: "‹" });
    nextBtn = Object.assign(document.createElement("button"), { type: "button", className: "gal-btn next", innerHTML: "›" });
    prevBtn.setAttribute("aria-label", "Previous photo");
    nextBtn.setAttribute("aria-label", "Next photo");
    dots = Object.assign(document.createElement("div"), { className: "gal-dots" });
    for (const [b, d] of [[prevBtn, -1], [nextBtn, 1]]) {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        step(d);
      });
    }
    // Swipe left/right on touch screens.
    let x0 = null;
    let swiped = false;
    el.addEventListener("pointerdown", (e) => { x0 = e.clientX; swiped = false; });
    el.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40 && list.length > 1) {
        swiped = true;
        step(dx < 0 ? 1 : -1);
      }
    });
    el.addEventListener("click", (e) => {
      if (swiped) {
        swiped = false;
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);
  }

  function urlsFor(p) {
    return [...new Set([p[size], p.src, ...(p.backups || [])].filter(Boolean))];
  }

  function show() {
    const p = list[i];
    if (!p) return;
    el.classList.add("loading");
    p._u = p._u || 0;
    img.src = p._urls[p._u];
    img.alt = currentAlt + (list.length > 1 ? ` (photo ${i + 1} of ${list.length})` : "");
    cap.href = p.link || "#";
    cap.textContent = p.credit;
    cap.hidden = !creditOn;
    if (!img.isConnected) {
      el.replaceChildren(img, cap, ...(nav ? [prevBtn, nextBtn, dots] : []));
    }
    renderNav();
  }

  function renderNav() {
    if (nav) {
      const multi = list.length > 1;
      prevBtn.hidden = nextBtn.hidden = dots.hidden = !multi;
      dots.innerHTML = multi ? list.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("") : "";
    }
    if (thumbsEl) {
      thumbsEl.innerHTML =
        list.length > 1
          ? list
              .map((p, k) => `<button type="button" class="thumb ${k === i ? "active" : ""}" data-k="${k}" aria-label="Photo ${k + 1}"><img src="${esc(p.thumb || p.src)}" alt="" loading="lazy"></button>`)
              .join("")
          : "";
      thumbsEl.querySelectorAll("img").forEach((t) => {
        t.onerror = () => t.closest(".thumb")?.classList.add("broken");
      });
    }
  }
  if (thumbsEl) {
    thumbsEl.addEventListener("click", (e) => {
      const b = e.target.closest(".thumb");
      if (!b) return;
      i = +b.dataset.k;
      show();
    });
  }

  function step(d) {
    if (list.length < 2) return;
    i = (i + d + list.length) % list.length;
    show();
  }

  img.onload = () => el.classList.remove("loading");
  img.onerror = () => {
    const p = list[i];
    if (!p) return;
    if (p._u < p._urls.length - 1) {
      p._u++;
      img.src = p._urls[p._u];
      return;
    }
    // Every URL for this photo failed: drop it and move on.
    list.splice(i, 1);
    if (list.length) {
      i = i % list.length;
      show();
    } else {
      i = -1;
      img.removeAttribute("src");
      el.classList.add("loading");
      el.innerHTML = `<span class="ph">${LEAF_SVG}</span>`;
      check();
    }
  };

  function check() {
    if (list.length || pending) return;
    if (more) {
      const m = more;
      more = null;
      api.track(m());
      return;
    }
    el.classList.remove("loading");
    el.classList.add("empty");
    el.innerHTML = `<span class="ph">${LEAF_SVG}<small>Photo unavailable</small></span>`;
    onEmpty?.();
  }

  // Quietly test photos the viewer hasn't reached yet, so broken ones are
  // removed before they are ever shown (only for browsable galleries).
  function probe(item) {
    const t = new Image();
    let u = 0;
    t.onload = () => { item._u = u; };
    t.onerror = () => {
      if (++u < item._urls.length) return void (t.src = item._urls[u]);
      const k = list.indexOf(item);
      if (k === -1 || k === i) return; // the visible photo handles its own failure
      list.splice(k, 1);
      if (k < i) i--;
      renderNav();
    };
    t.src = item._urls[0];
  }

  const api = {
    add(photos) {
      for (const p of photos || []) {
        if (!p || seen.has(p.src)) continue;
        seen.add(p.src);
        const item = { ...p, _urls: urlsFor(p), _u: 0 };
        list.push(item);
        if ((nav || thumbsEl) && list.length > 1) probe(item);
      }
      if (i === -1 && list.length) {
        i = 0;
        show();
      } else renderNav();
    },
    track(promise) {
      pending++;
      Promise.resolve(promise)
        .then((photos) => api.add(photos))
        .catch(() => {})
        .finally(() => {
          pending--;
          check();
        });
      return api;
    },
    fallback(loader) {
      more = loader;
      check();
      return api;
    },
    showCredit() {
      creditOn = true;
      if (list[i]) cap.hidden = false;
    },
    setAlt(text) {
      currentAlt = text;
      if (list[i]) img.alt = text;
    },
    get count() {
      return list.length;
    },
  };
  return api;
}

/**
 * Load a species' photos into a gallery.
 *   inat: "always" also loads iNaturalist photos; "fallback" only does so if
 *         the Wikipedia photo is missing or broken (used for the big grid).
 *   shuffle: start on a random photo when several are already cached.
 */
function loadPhotos(el, sp, { inat = "always", shuffle: mix = false, ...opts } = {}) {
  const g = createGallery(el, opts);
  const cachedList = media.cachedPhotos(sp);
  if (cachedList && cachedList.length) {
    g.add(mix ? shuffle(cachedList) : cachedList);
    return g;
  }
  g.track(media.wiki(sp).then(media.wikiPhotos));
  const fromInat = () => media.inat(sp).then(media.inatPhotos);
  if (inat === "always") g.track(fromInat());
  else g.fallback(fromInat);
  return g;
}

const lazy = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      lazy.unobserve(e.target);
      const sp = byId[e.target.dataset.photo];
      if (sp) loadPhotos(e.target, sp, { alt: e.target.dataset.alt, size: "thumb", credit: false, nav: false, inat: "fallback" });
    }
  },
  { rootMargin: "300px" }
);
function hydratePhotos(root = app) {
  root.querySelectorAll(".photo[data-photo]").forEach((el) => lazy.observe(el));
}

function setTitle(t) {
  document.title = t ? `${t} · Midwest Trees` : "Midwest Trees — learn the trees of the Midwest";
}

// Cleanup hook for views that bind global listeners (keyboard shortcuts).
let teardown = null;
function onKey(handler) {
  const fn = (e) => {
    if (e.target.closest("input, select, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    handler(e);
  };
  document.addEventListener("keydown", fn);
  teardown = () => document.removeEventListener("keydown", fn);
}

// ───────────────────────── views ─────────────────────────

function plantOfTheDay() {
  const d = new Date();
  const key = d.getFullYear() * 1000 + Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
  // Spread consecutive days across the list.
  return SPECIES[(key * 7919) % SPECIES.length];
}

function viewHome() {
  setTitle("");
  const s = store.summary(ALL_IDS);
  const st = store.stats();
  const potd = plantOfTheDay();
  const pct = (n) => (s.total ? (n / s.total) * 100 : 0);

  app.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">Field study · ${SPECIES.length} species</p>
        <h1>Learn to identify the trees of the Midwest</h1>
        <p class="lede">Know a tree, and know what it’s good for: nuts and syrup, traditional remedies, bow wood and fire starters — plus what’s poisonous. Browse the field guide, drill with flashcards and test yourself with quizzes.</p>
        <div class="actions">
          <a class="btn primary" href="#/flashcards">Study flashcards</a>
          <a class="btn" href="#/quiz">Take a quiz</a>
          <a class="btn ghost" href="#/guide">Open field guide</a>
        </div>
      </div>
      <a class="potd" href="#/species/${potd.id}">
        ${photoBox({ id: potd.id, alt: potd.common })}
        <div class="potd-body">
          <span class="eyebrow">Tree of the day</span>
          <strong>${esc(potd.common)}</strong>
          <em>${esc(potd.sci)}</em>
        </div>
      </a>
    </section>

    <section class="panel">
      <div class="panel-head">
        <h2>Your progress</h2>
        ${s.due ? `<a class="btn small primary" href="#/flashcards?deck=due">Review ${s.due} due</a>` : ""}
      </div>
      <div class="progress-bar" role="img" aria-label="${s.learned} learned, ${s.learning} learning, ${s.unseen} not started">
        <span class="seg learned" style="width:${pct(s.learned)}%"></span>
        <span class="seg learning" style="width:${pct(s.learning)}%"></span>
      </div>
      <div class="stat-row">
        <div class="stat"><b>${s.learned}</b><span><i class="key learned"></i>Learned</span></div>
        <div class="stat"><b>${s.learning}</b><span><i class="key learning"></i>Learning</span></div>
        <div class="stat"><b>${s.unseen}</b><span><i class="key"></i>Not started</span></div>
        <div class="stat"><b>${st.bestScore || 0}%</b><span>Best quiz</span></div>
        <div class="stat"><b>${st.bestStreak || 0}</b><span>Best streak</span></div>
      </div>
    </section>

    <section>
      <h2>Explore by use</h2>
      <div class="tiles">
        ${Object.entries(USES)
          .map(([key, u]) => {
            const ids = SPECIES.filter((sp) => sp.uses[key]).map((sp) => sp.id);
            const sum = store.summary(ids);
            return `<a class="tile" href="#/guide?use=${key}">
              <span class="tile-emoji" aria-hidden="true">${u.emoji}</span>
              <span class="tile-label">${esc(u.heading)}</span>
              <span class="tile-meta">${ids.length} trees · ${sum.learned} learned</span>
            </a>`;
          })
          .join("")}
      </div>
    </section>

    <section>
      <h2>Explore by group</h2>
      <div class="tiles">
        ${Object.entries(CATEGORIES)
          .map(([key, c]) => {
            const ids = SPECIES.filter((sp) => sp.cat === key).map((sp) => sp.id);
            const sum = store.summary(ids);
            return `<a class="tile" href="#/guide?cat=${key}">
              <span class="tile-emoji" aria-hidden="true">${c.emoji}</span>
              <span class="tile-label">${esc(c.label)}</span>
              <span class="tile-meta">${sum.learned}/${ids.length} learned</span>
            </a>`;
          })
          .join("")}
      </div>
    </section>

    <section>
      <h2>Explore by habitat</h2>
      <div class="chips">
        ${Object.entries(HABITATS)
          .map(([key, label]) => `<a class="chip" href="#/guide?hab=${key}">${esc(label)}</a>`)
          .join("")}
      </div>
    </section>

    <section class="muted-section">
      <p>Progress is saved in this browser only.
        <button class="link-btn" data-action="reset">Reset progress</button></p>
    </section>
  `;
  hydratePhotos();
  app.querySelector("[data-action=reset]").addEventListener("click", () => {
    if (confirm("Reset all learning progress and quiz stats?")) {
      store.reset();
      viewHome();
    }
  });
}

function viewGuide(params) {
  setTitle("Field guide");
  const f = {
    q: params.get("q") || "",
    cat: params.get("cat") || "",
    hab: params.get("hab") || "",
    use: params.get("use") || "",
    status: params.get("status") || "",
  };

  app.innerHTML = `
    <header class="view-head">
      <h1>Field guide</h1>
      <p class="lede">Tap any tree to see how to recognise it and what it’s used for.</p>
    </header>
    <div class="filters" role="search">
      <input type="search" id="q" placeholder="Search names, families, uses (e.g. syrup, dye)…" value="${esc(f.q)}" aria-label="Search trees">
      <select id="hab" aria-label="Habitat">
        <option value="">All habitats</option>
        ${Object.entries(HABITATS).map(([k, v]) => `<option value="${k}" ${k === f.hab ? "selected" : ""}>${esc(v)}</option>`).join("")}
      </select>
      <select id="use" aria-label="Use">
        <option value="">Any use</option>
        ${Object.entries(USES).map(([k, u]) => `<option value="${k}" ${k === f.use ? "selected" : ""}>${u.emoji} ${esc(u.heading)}</option>`).join("")}
      </select>
      <select id="status" aria-label="Progress">
        ${[["", "Any progress"], ["new", "Not started"], ["learning", "Learning"], ["learned", "Learned"], ["due", "Due for review"]]
          .map(([k, v]) => `<option value="${k}" ${k === f.status ? "selected" : ""}>${v}</option>`)
          .join("")}
      </select>
    </div>
    <div class="chips" id="cats">
      <button class="chip ${f.cat ? "" : "active"}" data-cat="">All</button>
      ${Object.entries(CATEGORIES)
        .map(([k, c]) => `<button class="chip ${k === f.cat ? "active" : ""}" data-cat="${k}">${c.emoji} ${esc(c.label)}</button>`)
        .join("")}
    </div>
    <p class="result-count" id="count" aria-live="polite"></p>
    <div class="grid" id="grid"></div>
  `;

  const grid = app.querySelector("#grid");
  const count = app.querySelector("#count");

  const syncUrl = () => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
    const qs = p.toString();
    history.replaceState(null, "", `#/guide${qs ? "?" + qs : ""}`);
  };

  const render = () => {
    const list = filterSpecies(f);
    count.textContent = `${list.length} of ${SPECIES.length} trees`;
    grid.innerHTML = list.length
      ? list
          .map((s) => {
            const m = masteryLabel(s.id);
            return `<a class="card" href="#/species/${s.id}">
              ${photoBox({ id: s.id, alt: s.common })}
              <div class="card-body">
                <h3>${esc(s.common)}</h3>
                <p class="sci">${esc(s.sci)}</p>
                <div class="card-foot">
                  <span class="badge ${m.cls}">${m.text}</span>
                  ${s.origin === "introduced" ? `<span class="badge intro">Introduced</span>` : ""}
                  <span class="use-icons">${useIcons(s)}${s.caution ? `<span class="use-icon" title="Has a caution" aria-label="Has a caution">⚠️</span>` : ""}</span>
                </div>
              </div>
            </a>`;
          })
          .join("")
      : `<div class="empty-state">No trees match those filters.</div>`;
    hydratePhotos(grid);
  };

  app.querySelector("#q").addEventListener("input", (e) => { f.q = e.target.value; syncUrl(); render(); });
  app.querySelector("#hab").addEventListener("change", (e) => { f.hab = e.target.value; syncUrl(); render(); });
  app.querySelector("#use").addEventListener("change", (e) => { f.use = e.target.value; syncUrl(); render(); });
  app.querySelector("#status").addEventListener("change", (e) => { f.status = e.target.value; syncUrl(); render(); });
  app.querySelector("#cats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    f.cat = b.dataset.cat;
    app.querySelectorAll("#cats .chip").forEach((c) => c.classList.toggle("active", c === b));
    syncUrl();
    render();
  });
  render();
}

function viewSpecies(id) {
  const sp = byId[id];
  if (!sp) return viewNotFound();
  setTitle(sp.common);
  const idx = SPECIES.indexOf(sp);
  const prev = SPECIES[(idx - 1 + SPECIES.length) % SPECIES.length];
  const next = SPECIES[(idx + 1) % SPECIES.length];
  const m = masteryLabel(sp.id);
  const cat = CATEGORIES[sp.cat];

  app.innerHTML = `
    <nav class="crumbs"><a href="#/guide">← Field guide</a></nav>
    <article class="detail">
      <div class="gallery">
        <div class="photo hero-photo loading"><span class="ph">${LEAF_SVG}</span></div>
        <div class="thumbs" id="thumbs"></div>
      </div>
      <div class="detail-body">
        <p class="eyebrow">${cat.emoji} ${esc(cat.label)} · ${esc(sp.family)}</p>
        <h1>${esc(sp.common)}</h1>
        <p class="sci big">${esc(sp.sci)}</p>
        ${sp.aka.length ? `<p class="aka">Also called: ${sp.aka.map(esc).join(", ")}</p>` : ""}
        <div class="tags">
          ${sp.habitats.map((h) => `<a class="chip small" href="#/guide?hab=${h}">${esc(HABITATS[h])}</a>`).join("")}
          <span class="badge ${sp.origin === "native" ? "native" : "intro"}">${sp.origin === "native" ? "Native" : "Introduced"}</span>
        </div>

        <section class="callout">
          <h2>How to recognise it</h2>
          <p>${esc(sp.idTips)}</p>
        </section>

        ${usesSection(sp)}

        <section>
          <h2>Did you know?</h2>
          <ul class="facts">${sp.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </section>

        <section id="extract" hidden>
          <h2>From Wikipedia</h2>
          <p class="extract"></p>
        </section>

        <section class="mastery-box">
          <div>
            <span class="badge ${m.cls}" id="mlabel">${m.text}</span>
            <span id="mdots">${masteryDots(sp.id)}</span>
          </div>
          <div class="mastery-actions">
            <button class="btn small" data-box="${store.LEARNED_BOX}">I know this one</button>
            <button class="btn small ghost" data-box="0">Reset</button>
          </div>
        </section>

        <p class="links" id="links"></p>
      </div>
    </article>
    <nav class="pager">
      <a class="btn ghost" href="#/species/${prev.id}">← ${esc(prev.common)}</a>
      <a class="btn ghost" href="#/species/${next.id}">${esc(next.common)} →</a>
    </nav>
  `;

  const hero = app.querySelector(".hero-photo");
  const thumbs = app.querySelector("#thumbs");
  const links = app.querySelector("#links");

  media.wiki(sp).then((w) => {
    if (!hero.isConnected || w.missing) return;
    if (w.extract) {
      const sec = app.querySelector("#extract");
      sec.querySelector(".extract").textContent = w.extract;
      sec.hidden = false;
    }
  }).catch(() => {});

  loadPhotos(hero, sp, { alt: sp.common, thumbsEl: thumbs });

  Promise.allSettled([media.wiki(sp), media.inat(sp)]).then(([w, n]) => {
    if (!links.isConnected) return;
    const out = [];
    if (w.value && !w.value.missing) out.push(`<a href="${esc(w.value.url)}" target="_blank" rel="noopener">Wikipedia ↗</a>`);
    if (n.value && !n.value.missing) out.push(`<a href="${esc(n.value.url)}" target="_blank" rel="noopener">iNaturalist ↗</a>`);
    links.innerHTML = out.join(" · ");
  });

  app.querySelector(".mastery-actions").addEventListener("click", (e) => {
    const b = e.target.closest("[data-box]");
    if (!b) return;
    store.setBox(sp.id, +b.dataset.box);
    const ml = masteryLabel(sp.id);
    const label = app.querySelector("#mlabel");
    label.className = `badge ${ml.cls}`;
    label.textContent = ml.text;
    app.querySelector("#mdots").innerHTML = masteryDots(sp.id);
  });

  onKey((e) => {
    if (e.key === "ArrowLeft") location.hash = `#/species/${prev.id}`;
    if (e.key === "ArrowRight") location.hash = `#/species/${next.id}`;
  });
}

// Shared "pick a deck" form for flashcards and quizzes.
function deckOptions(selected) {
  const opts = [
    ["all", `All trees (${SPECIES.length})`],
    ["due", `Due for review (${store.summary(ALL_IDS).due})`],
    ["new", `Not started yet (${store.summary(ALL_IDS).unseen})`],
    ...Object.entries(USES).map(([k, u]) => [`use:${k}`, `${u.emoji} ${u.heading} (${SPECIES.filter((s) => s.uses[k]).length})`]),
    ...Object.entries(CATEGORIES).map(([k, c]) => [k, `${c.label} (${SPECIES.filter((s) => s.cat === k).length})`]),
  ];
  return opts.map(([k, v]) => `<option value="${k}" ${k === selected ? "selected" : ""}>${esc(v)}</option>`).join("");
}

function deckSpecies(deck, ids) {
  if (ids) return ids.map((id) => byId[id]).filter(Boolean);
  if (deck === "due") return filterSpecies({ status: "due" });
  if (deck === "new") return filterSpecies({ status: "new" });
  if (CATEGORIES[deck]) return filterSpecies({ cat: deck });
  if (deck?.startsWith("use:") && USES[deck.slice(4)]) return filterSpecies({ use: deck.slice(4) });
  return SPECIES.slice();
}

// Order cards so that overdue reviews come first, then new cards, then the rest.
function smartOrder(list) {
  const now = Date.now();
  const due = shuffle(list.filter((s) => store.isDue(s.id, now))).sort((a, b) => store.card(a.id).box - store.card(b.id).box);
  const fresh = shuffle(list.filter((s) => !store.isSeen(s.id)));
  const rest = shuffle(list.filter((s) => store.isSeen(s.id) && !store.isDue(s.id, now)));
  return [...due, ...fresh, ...rest];
}

function viewFlashcards(params) {
  setTitle("Flashcards");
  const preset = params.get("ids")?.split(",").filter((id) => byId[id]);
  const deck = params.get("deck") || store.getPref("fcDeck", "all");
  const size = store.getPref("fcSize", "15");
  const face = store.getPref("fcFace", "photo");

  if (preset?.length) return startFlashcards(preset.map((id) => byId[id]), face);

  app.innerHTML = `
    <header class="view-head">
      <h1>Flashcards</h1>
      <p class="lede">See the tree, try to name it, then flip. Cards you know come back less often; cards you miss come back soon.</p>
    </header>
    <form class="setup panel" id="setup">
      <label>Deck <select name="deck">${deckOptions(deck)}</select></label>
      <label>Cards per session
        <select name="size">${["10", "15", "25", "all"].map((v) => `<option ${v === size ? "selected" : ""} value="${v}">${v === "all" ? "All" : v}</option>`).join("")}</select>
      </label>
      <fieldset>
        <legend>Front of card</legend>
        <label class="radio"><input type="radio" name="face" value="photo" ${face === "photo" ? "checked" : ""}> Photo</label>
        <label class="radio"><input type="radio" name="face" value="clue" ${face === "clue" ? "checked" : ""}> Field description</label>
        <label class="radio"><input type="radio" name="face" value="uses" ${face === "uses" ? "checked" : ""}> Uses (which tree is good for this?)</label>
        <label class="radio"><input type="radio" name="face" value="name" ${face === "name" ? "checked" : ""}> Name (recall the features and uses)</label>
      </fieldset>
      <button class="btn primary" type="submit">Start studying</button>
    </form>
  `;
  app.querySelector("#setup").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const d = fd.get("deck"), s = fd.get("size"), fc = fd.get("face");
    store.setPref("fcDeck", d);
    store.setPref("fcSize", s);
    store.setPref("fcFace", fc);
    let list = smartOrder(deckSpecies(d));
    if (s !== "all") list = list.slice(0, +s);
    if (!list.length) {
      alert(d === "due" ? "Nothing is due for review — nice work! Pick another deck." : "That deck is empty.");
      return;
    }
    startFlashcards(list, fc);
  });
}

function redact(text, sp) {
  // Hide the plant's own names in clue text so it doesn't give the answer away.
  const words = [sp.common, ...sp.aka, ...sp.sci.split(" ")]
    .flatMap((n) => n.split(/[\s-]+/))
    .filter((w) => w.length > 3)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return text;
  return text.replace(new RegExp(`\\b(${words.join("|")})\\b`, "gi"), "▢▢▢");
}

// When no photo at all can be loaded, show the field description instead so
// the card or question can still be answered.
function photoFallbackClue(el, sp) {
  if (el.nextElementSibling?.classList.contains("fallback-clue")) return;
  el.insertAdjacentHTML(
    "afterend",
    `<p class="fallback-clue"><b>No photo could be loaded — here's the field description:</b> ${esc(redact(sp.idTips, sp))}</p>`
  );
}

function startFlashcards(list, face) {
  media.prefetch(list, { photos: true });
  let i = 0;
  let flipped = false;
  const results = { right: [], wrong: [] };

  const renderCard = () => {
    if (i >= list.length) return renderDone();
    const sp = list[i];
    flipped = false;
    const front =
      face === "photo"
        ? `<div class="photo fc-photo loading"><span class="ph">${LEAF_SVG}</span></div>`
        : face === "clue"
          ? `<div class="fc-clue"><span class="eyebrow">${CATEGORIES[sp.cat].emoji} ${esc(CATEGORIES[sp.cat].label)}</span><p>${esc(redact(sp.idTips, sp))}</p></div>`
          : face === "uses"
            ? `<div class="fc-clue">${useClue(sp)}<p class="hint">Which tree is this?</p></div>`
            : `<div class="fc-clue"><h2>${esc(sp.common)}</h2><p class="sci big">${esc(sp.sci)}</p><p class="hint">What does it look like? What is it used for?</p></div>`;

    app.innerHTML = `
      <div class="session-head">
        <a href="#/flashcards" class="btn small ghost">✕ End</a>
        <div class="progress-bar thin"><span class="seg learned" style="width:${(i / list.length) * 100}%"></span></div>
        <span class="counter">${i + 1} / ${list.length}</span>
      </div>
      <div class="flashcard" id="card" tabindex="0" role="button" aria-label="Flip card">
        <div class="fc-face fc-front">
          ${front}
          <p class="tap-hint">Tap or press Space to flip</p>
        </div>
        <div class="fc-face fc-back" hidden>
          <div class="fc-back-photo"></div>
          <div class="fc-back-body">
            <h2>${esc(sp.common)}</h2>
            <p class="sci big">${esc(sp.sci)}</p>
            ${sp.aka.length ? `<p class="aka">${sp.aka.map(esc).join(" · ")}</p>` : ""}
            <p class="fc-tips"><b>Look for:</b> ${esc(sp.idTips)}</p>
            ${usesCompact(sp)}
            <a class="more" href="#/species/${sp.id}" target="_blank" rel="noopener">Open in field guide ↗</a>
          </div>
        </div>
      </div>
      <div class="rate" id="rate" hidden>
        <button class="btn big again" data-r="0"><kbd>1</kbd> Still learning</button>
        <button class="btn big good" data-r="1"><kbd>2</kbd> Got it</button>
      </div>
    `;
    const cardEl = app.querySelector("#card");
    let gallery = null;
    if (face === "photo") {
      const el = cardEl.querySelector(".fc-photo");
      gallery = loadPhotos(el, sp, {
        alt: "Mystery tree",
        credit: false,
        shuffle: true,
        onEmpty: () => photoFallbackClue(el, sp),
      });
    }

    const flip = () => {
      if (flipped) return;
      flipped = true;
      cardEl.classList.add("flipped");
      cardEl.querySelector(".fc-front").hidden = true;
      cardEl.querySelector(".fc-back").hidden = false;
      app.querySelector("#rate").hidden = false;
      const backPhoto = cardEl.querySelector(".fc-back-photo");
      if (gallery) {
        // Carry the same gallery (and the photo being viewed) to the back.
        backPhoto.append(cardEl.querySelector(".fc-photo"));
        gallery.setAlt(sp.common);
        gallery.showCredit();
      } else {
        backPhoto.innerHTML = `<div class="photo"></div>`;
        loadPhotos(backPhoto.firstElementChild, sp, { alt: sp.common });
      }
    };
    cardEl.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      flip();
    });
    app.querySelector("#rate").addEventListener("click", (e) => {
      const b = e.target.closest("[data-r]");
      if (b) rate(b.dataset.r === "1");
    });
    cardEl.focus({ preventScroll: true });
  };

  const rate = (ok) => {
    const sp = list[i];
    store.record(sp.id, ok);
    (ok ? results.right : results.wrong).push(sp);
    i++;
    renderCard();
  };

  const renderDone = () => {
    if (teardown) teardown();
    teardown = null;
    app.innerHTML = `
      <section class="panel done">
        <h1>Session complete 🌿</h1>
        <p class="big-score">${results.right.length} / ${list.length}</p>
        <p>You knew ${results.right.length} and are still learning ${results.wrong.length}.</p>
        ${results.wrong.length ? `<h2>Keep practising</h2><ul class="mini-list">${results.wrong.map((s) => `<li><a href="#/species/${s.id}">${esc(s.common)}</a> <em>${esc(s.sci)}</em></li>`).join("")}</ul>` : ""}
        <div class="actions">
          ${results.wrong.length ? `<a class="btn primary" href="#/flashcards?ids=${results.wrong.map((s) => s.id).join(",")}&t=${Date.now()}">Repeat missed cards</a>` : ""}
          <a class="btn" href="#/flashcards?t=${Date.now()}">New session</a>
          <a class="btn ghost" href="#/quiz">Take a quiz</a>
        </div>
      </section>
    `;
  };

  onKey((e) => {
    if (i >= list.length) return;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      flipCurrent();
    } else if (flipped && (e.key === "1" || e.key === "ArrowLeft")) rate(false);
    else if (flipped && (e.key === "2" || e.key === "ArrowRight")) rate(true);
  });
  // Each card defines its own flip handler; route the keyboard to it.
  const flipCurrent = () => app.querySelector("#card")?.click();

  renderCard();
}

const QUIZ_MODES = {
  photo: { label: "Photo → name", desc: "See a photo, pick the right name." },
  reverse: { label: "Name → photo", desc: "See a name, pick the right photo." },
  clue: { label: "Description → name", desc: "Read field notes, pick the tree. Works offline." },
  uses: { label: "Use → name", desc: "Which tree gives syrup, bow wood or a cough remedy? Works offline." },
};

function viewQuiz(params) {
  setTitle("Quiz");
  const mode = params.get("mode") || store.getPref("qMode", "photo");
  const deck = params.get("deck") || store.getPref("qDeck", "all");
  const len = store.getPref("qLen", "10");

  app.innerHTML = `
    <header class="view-head">
      <h1>Quiz</h1>
      <p class="lede">Multiple choice. Build a streak — every answer updates your flashcard progress too.</p>
    </header>
    <form class="setup panel" id="setup">
      <fieldset>
        <legend>Question type</legend>
        ${Object.entries(QUIZ_MODES)
          .map(([k, m]) => `<label class="radio card-radio"><input type="radio" name="mode" value="${k}" ${k === mode ? "checked" : ""}><span><b>${m.label}</b><small>${m.desc}</small></span></label>`)
          .join("")}
      </fieldset>
      <label>Trees <select name="deck">${deckOptions(deck)}</select></label>
      <label>Questions
        <select name="len">${["5", "10", "20", "all"].map((v) => `<option ${v === len ? "selected" : ""} value="${v}">${v === "all" ? "All" : v}</option>`).join("")}</select>
      </label>
      <button class="btn primary" type="submit">Start quiz</button>
    </form>
  `;
  app.querySelector("#setup").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const m = fd.get("mode"), d = fd.get("deck"), l = fd.get("len");
    store.setPref("qMode", m);
    store.setPref("qDeck", d);
    store.setPref("qLen", l);
    let pool = shuffle(deckSpecies(d));
    if (l !== "all") pool = pool.slice(0, +l);
    if (!pool.length) {
      alert(d === "due" ? "Nothing is due for review right now. Pick another set." : "That set is empty.");
      return;
    }
    startQuiz(pool, m);
  });
}

function distractors(sp, n = 3, { mode } = {}) {
  const same = shuffle(SPECIES.filter((s) => s !== sp && s.cat === sp.cat));
  const other = shuffle(SPECIES.filter((s) => s !== sp && s.cat !== sp.cat));
  // Use clues (e.g. "leach the acorns", "tap for syrup") are shared within a
  // group, so for that mode pick wrong answers from other groups, one per group.
  if (mode === "uses") {
    const seen = new Set();
    return other.filter((s) => !seen.has(s.cat) && seen.add(s.cat)).slice(0, n);
  }
  return [...same, ...other].slice(0, n);
}

function startQuiz(questions, mode) {
  if (mode === "photo" || mode === "reverse") media.prefetch(questions, { photos: true });

  let i = 0, score = 0, streak = 0, best = 0;
  const missed = [];
  let answered = false;
  let choose = () => {};

  const renderQ = () => {
    if (i >= questions.length) return renderEnd();
    const sp = questions[i];
    answered = false;
    const options = shuffle([sp, ...distractors(sp, 3, { mode })]);

    const prompt =
      mode === "photo"
        ? `<div class="photo quiz-photo loading"><span class="ph">${LEAF_SVG}</span></div><p class="q-text">What tree is this?</p>`
        : mode === "reverse"
          ? `<div class="q-name"><span class="eyebrow">Find the photo of</span><h2>${esc(sp.common)}</h2><p class="sci big">${esc(sp.sci)}</p></div>`
          : mode === "uses"
            ? `<div class="q-clue">${useClue(sp)}<p class="q-text">Which tree is this?</p></div>`
            : `<div class="q-clue"><span class="eyebrow">${CATEGORIES[sp.cat].emoji} ${esc(CATEGORIES[sp.cat].label)} · ${sp.habitats.map((h) => esc(HABITATS[h])).join(", ")}</span><p>${esc(redact(sp.idTips, sp))}</p><p class="q-text">Which tree is described?</p></div>`;

    const optHtml =
      mode === "reverse"
        ? `<div class="options photos">${options
            .map((o, k) => `<button class="opt photo-opt" data-id="${o.id}"><kbd>${k + 1}</kbd><div class="photo loading" data-opt="${o.id}"><span class="ph">${LEAF_SVG}</span></div><span class="opt-name" hidden>${esc(o.common)}</span></button>`)
            .join("")}</div>`
        : `<div class="options">${options
            .map((o, k) => `<button class="opt" data-id="${o.id}"><kbd>${k + 1}</kbd><span><b>${esc(o.common)}</b><em>${esc(o.sci)}</em></span></button>`)
            .join("")}</div>`;

    app.innerHTML = `
      <div class="session-head">
        <a href="#/quiz" class="btn small ghost">✕ End</a>
        <div class="progress-bar thin"><span class="seg learned" style="width:${(i / questions.length) * 100}%"></span></div>
        <span class="counter">${i + 1} / ${questions.length}</span>
      </div>
      <div class="scoreline"><span>Score <b>${score}</b></span><span>Streak <b>${streak}</b>${streak >= 3 ? " 🔥" : ""}</span></div>
      <section class="quiz">
        <div class="prompt">${prompt}</div>
        ${optHtml}
        <div class="feedback" id="feedback" aria-live="polite"></div>
      </section>
    `;

    let gallery = null;
    if (mode === "photo") {
      const el = app.querySelector(".quiz-photo");
      gallery = loadPhotos(el, sp, {
        alt: "Mystery tree",
        credit: false,
        shuffle: true,
        onEmpty: () => photoFallbackClue(el, sp),
      });
    }
    if (mode === "reverse") {
      app.querySelectorAll("[data-opt]").forEach((el, k) => {
        loadPhotos(el, byId[el.dataset.opt], {
          alt: `Option ${k + 1}`,
          credit: false,
          nav: false,
          size: "thumb",
          shuffle: true,
          inat: "fallback",
        });
      });
    }

    choose = (id) => {
      if (answered) return;
      answered = true;
      const ok = id === sp.id;
      store.record(sp.id, ok);
      if (ok) {
        score++;
        streak++;
        best = Math.max(best, streak);
      } else {
        streak = 0;
        missed.push(sp);
      }
      app.querySelectorAll(".opt").forEach((b) => {
        b.disabled = true;
        if (b.dataset.id === sp.id) b.classList.add("correct");
        else if (b.dataset.id === id) b.classList.add("wrong");
        b.querySelector(".opt-name")?.removeAttribute("hidden");
      });
      if (gallery) {
        gallery.setAlt(sp.common);
        gallery.showCredit();
      }
      const fb = app.querySelector("#feedback");
      fb.className = `feedback ${ok ? "ok" : "no"}`;
      fb.innerHTML = `
        <p class="verdict">${ok ? "Correct!" : `Not quite — it's the <b>${esc(sp.common)}</b>.`}</p>
        <p class="tip"><b>Look for:</b> ${esc(sp.idTips)}</p>
        ${usesCompact(sp)}
        <button class="btn primary" id="next">${i + 1 < questions.length ? "Next question" : "See results"} <kbd>↵</kbd></button>
      `;
      app.querySelector(".scoreline").innerHTML = `<span>Score <b>${score}</b></span><span>Streak <b>${streak}</b>${streak >= 3 ? " 🔥" : ""}</span>`;
      const next = app.querySelector("#next");
      next.addEventListener("click", () => { i++; renderQ(); });
      next.focus({ preventScroll: true });
      fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
    };

    app.querySelector(".options").addEventListener("click", (e) => {
      const b = e.target.closest(".opt");
      if (b) choose(b.dataset.id);
    });
  };

  const renderEnd = () => {
    if (teardown) teardown();
    teardown = null;
    store.recordQuiz(score, questions.length, best);
    const pct = Math.round((score / questions.length) * 100);
    const msg = pct === 100 ? "Perfect! You're a real bush guide. 🏆" : pct >= 80 ? "Excellent work! 🌟" : pct >= 50 ? "Good going — keep practising. 🌱" : "Every expert started here. Try the flashcards! 🌿";
    app.innerHTML = `
      <section class="panel done">
        <h1>Quiz complete</h1>
        <p class="big-score">${score} / ${questions.length}</p>
        <p>${pct}% · best streak ${best}</p>
        <p>${msg}</p>
        ${missed.length ? `<h2>Review these</h2><ul class="mini-list">${missed.map((s) => `<li><a href="#/species/${s.id}">${esc(s.common)}</a> <em>${esc(s.sci)}</em></li>`).join("")}</ul>` : ""}
        <div class="actions">
          ${missed.length ? `<a class="btn primary" href="#/flashcards?ids=${missed.map((s) => s.id).join(",")}">Study missed with flashcards</a>` : ""}
          <a class="btn" href="#/quiz?t=${Date.now()}">New quiz</a>
          <a class="btn ghost" href="#/">Home</a>
        </div>
      </section>
    `;
  };

  onKey((e) => {
    if (i >= questions.length) return;
    if (!answered && /^[1-4]$/.test(e.key)) {
      const b = app.querySelectorAll(".opt")[+e.key - 1];
      if (b) choose(b.dataset.id);
    } else if (answered && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      app.querySelector("#next")?.click();
    }
  });

  renderQ();
}

function viewNotFound() {
  setTitle("Not found");
  app.innerHTML = `<section class="panel done"><h1>Lost in the bush</h1><p>That page doesn't exist.</p><a class="btn primary" href="#/">Go home</a></section>`;
}

// ───────────────────────── router & shell ─────────────────────────

const ROUTES = {
  "": viewHome,
  guide: (r) => viewGuide(r.params),
  species: (r) => viewSpecies(r.arg),
  flashcards: (r) => viewFlashcards(r.params),
  quiz: (r) => viewQuiz(r.params),
};

function route() {
  if (teardown) teardown();
  teardown = null;
  const r = parseHash();
  const view = ROUTES[r.view] || viewNotFound;
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const active = a.dataset.nav === r.view || (a.dataset.nav === "guide" && r.view === "species");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  view(r);
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const apply = (t) => {
    if (t) document.documentElement.dataset.theme = t;
    else delete document.documentElement.dataset.theme;
    const dark = t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    btn.textContent = dark ? "☀︎" : "☾";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  apply(store.getPref("theme", ""));
  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    store.setPref("theme", next);
    apply(next);
  });
}

initTheme();
window.addEventListener("hashchange", route);
route();
