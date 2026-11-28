// Photo and description lookup.
// Photos come from Wikipedia (lead image + summary) and iNaturalist (extra,
// community photos with per-photo credits). Results are cached in
// localStorage so each species is only fetched once a month.

const CACHE_KEY = "midwest-trees:media:v2";
const TTL = 30 * 24 * 60 * 60 * 1000;
const WIKI = "https://en.wikipedia.org/api/rest_v1/page/summary/";
const INAT = "https://api.inaturalist.org/v1/taxa";

let cache = {};
try {
  cache = JSON.parse(localStorage.getItem(CACHE_KEY)) || {};
} catch {
  cache = {};
}
let saveTimer;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      /* quota exceeded: keep in-memory cache only */
    }
  }, 300);
}

function cached(id, source) {
  const entry = cache[id]?.[source];
  if (entry && Date.now() - entry.t < TTL) return entry;
  return null;
}
function store(id, source, data) {
  cache[id] = cache[id] || {};
  cache[id][source] = { ...data, t: Date.now() };
  persist();
  return cache[id][source];
}

// Tiny concurrency-limited queue so we stay polite to public APIs.
function queue(concurrency, gapMs = 0) {
  let active = 0;
  const waiting = [];
  const next = () => {
    if (active >= concurrency || !waiting.length) return;
    active++;
    const { fn, resolve, reject } = waiting.shift();
    fn()
      .then(resolve, reject)
      .finally(() => setTimeout(() => { active--; next(); }, gapMs));
  };
  return (fn) => new Promise((resolve, reject) => { waiting.push({ fn, resolve, reject }); next(); });
}
const wikiQueue = queue(4);
const inatQueue = queue(1, 700);

const inflight = new Map();
function once(key, fn) {
  if (!inflight.has(key)) inflight.set(key, fn().finally(() => inflight.delete(key)));
  return inflight.get(key);
}

class NotFound extends Error {}

async function getJSON(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (res.status === 404) throw new NotFound(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

// Wikimedia serves (and caches) only a fixed set of thumbnail widths, so we
// ask for one of those rather than an arbitrary size.
function sizedWikiImage(data, width) {
  const orig = data.originalimage;
  if (orig && orig.width <= width) return orig.source;
  const thumb = data.thumbnail?.source;
  if (!thumb) return orig?.source || null;
  // Thumbnail URLs contain "/NNNpx-"; swap in the width we want.
  return /\/\d+px-/.test(thumb) ? thumb.replace(/\/\d+px-/, `/${width}px-`) : thumb;
}

/** Wikipedia summary: { title, extract, url, image, thumb } or { missing: true }. */
export function wiki(sp) {
  const hit = cached(sp.id, "wiki");
  if (hit) return Promise.resolve(hit);
  return once(`wiki:${sp.id}`, () =>
    wikiQueue(async () => {
      const title = encodeURIComponent((sp.wiki || sp.sci).replace(/ /g, "_"));
      try {
        const d = await getJSON(WIKI + title);
        return store(sp.id, "wiki", {
          title: d.title,
          extract: d.extract || "",
          url: d.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${title}`,
          image: sizedWikiImage(d, 960),
          thumb: sizedWikiImage(d, 500),
          // Backups in case a resized thumbnail is refused.
          apiThumb: d.thumbnail?.source || null,
          original: d.originalimage?.source || null,
        });
      } catch (e) {
        if (e instanceof NotFound) return store(sp.id, "wiki", { missing: true });
        throw e;
      }
    })
  );
}

function inatSize(url, size) {
  return url ? url.replace(/\/(square|small|medium|large|original)\./, `/${size}.`) : url;
}

function inatPhoto(p) {
  const base = p.medium_url || p.url;
  return {
    src: inatSize(base, "large"),
    thumb: inatSize(base, "medium"),
    backups: [inatSize(base, "medium"), inatSize(base, "small")],
    credit: p.attribution || "iNaturalist contributor",
  };
}

/** iNaturalist photos: { url, photos: [{ src, thumb, credit }] } or { missing: true }. */
export function inat(sp) {
  const hit = cached(sp.id, "inat");
  if (hit) return Promise.resolve(hit);
  return once(`inat:${sp.id}`, () =>
    inatQueue(async () => {
      const q = encodeURIComponent(sp.sci);
      const search = await getJSON(`${INAT}?q=${q}&per_page=10&is_active=true`);
      const want = sp.sci.toLowerCase();
      const taxon =
        search.results.find((t) => t.name?.toLowerCase() === want) ||
        search.results.find((t) => t.rank === "species");
      if (!taxon) return store(sp.id, "inat", { missing: true });
      const detail = await getJSON(`${INAT}/${taxon.id}`);
      const t = detail.results?.[0] || taxon;
      const photos = (t.taxon_photos || [])
        .map((tp) => tp.photo)
        .filter((p) => p?.medium_url || p?.url)
        .slice(0, 8)
        .map(inatPhoto);
      if (!photos.length && t.default_photo) photos.push(inatPhoto(t.default_photo));
      return store(sp.id, "inat", {
        url: `https://www.inaturalist.org/taxa/${t.id}`,
        photos,
      });
    })
  );
}

/** Photo objects from a Wikipedia summary result (0 or 1 items). */
export function wikiPhotos(w) {
  if (!w || w.missing || !w.image) return [];
  return [
    {
      src: w.image,
      thumb: w.thumb || w.image,
      backups: [w.apiThumb, w.original].filter(Boolean),
      credit: "Wikipedia",
      link: w.url,
    },
  ];
}

/** Photo objects from an iNaturalist result. */
export function inatPhotos(n) {
  if (!n || n.missing) return [];
  return n.photos.map((p) => ({ ...p, link: n.url }));
}

/** Every photo we already have cached for a species, or null if a source is still unknown. */
export function cachedPhotos(sp) {
  const w = cached(sp.id, "wiki");
  const n = cached(sp.id, "inat");
  if (!w || !n) return null;
  return [...wikiPhotos(w), ...inatPhotos(n)];
}

/** Warm the cache for a set of species in the background. */
export function prefetch(list, { photos = false } = {}) {
  for (const sp of list) {
    wiki(sp).catch(() => {});
    if (photos) inat(sp).catch(() => {});
  }
}

export function clearCache() {
  cache = {};
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {
    /* ignore */
  }
}
