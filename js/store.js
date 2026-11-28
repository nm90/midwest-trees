// Learning progress, stored in localStorage.
// Uses a simple Leitner system: boxes 1-5, each with a longer review interval.

const KEY = "midwest-trees:progress:v1";
const DAY = 24 * 60 * 60 * 1000;
// Days until the next review after landing in box N (index = box).
const INTERVALS = [0, 0, 1, 3, 7, 16];
export const MAX_BOX = 5;
export const LEARNED_BOX = 4;

function safeGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage full or blocked: progress just won't persist */
  }
}

function load() {
  try {
    const raw = JSON.parse(safeGet(KEY));
    if (raw && typeof raw === "object" && raw.cards) return raw;
  } catch {
    /* fall through */
  }
  return { cards: {}, stats: { quizzes: 0, bestScore: 0, bestStreak: 0 } };
}

let state = load();
const save = () => safeSet(KEY, JSON.stringify(state));

export function card(id) {
  return state.cards[id] || { box: 0, due: 0, seen: 0, right: 0, wrong: 0 };
}

export function record(id, correct, now = Date.now()) {
  const c = { ...card(id) };
  c.seen += 1;
  if (correct) {
    c.right += 1;
    // A brand-new card answered correctly skips straight to box 2.
    c.box = c.box === 0 ? 2 : Math.min(MAX_BOX, c.box + 1);
  } else {
    c.wrong += 1;
    c.box = 1;
  }
  c.due = now + INTERVALS[c.box] * DAY;
  state.cards[id] = c;
  save();
  return c;
}

export function setBox(id, box, now = Date.now()) {
  const c = { ...card(id), box };
  c.due = now + INTERVALS[box] * DAY;
  if (box === 0) delete state.cards[id];
  else state.cards[id] = c;
  save();
}

export const isLearned = (id) => card(id).box >= LEARNED_BOX;
export const isSeen = (id) => card(id).seen > 0 || card(id).box > 0;
export const isDue = (id, now = Date.now()) => isSeen(id) && card(id).due <= now;

export function summary(ids, now = Date.now()) {
  let learned = 0, learning = 0, due = 0;
  for (const id of ids) {
    if (isLearned(id)) learned++;
    else if (isSeen(id)) learning++;
    if (isDue(id, now)) due++;
  }
  return { learned, learning, unseen: ids.length - learned - learning, due, total: ids.length };
}

export function stats() {
  return { ...state.stats };
}

export function recordQuiz(score, total, bestStreak) {
  const s = state.stats;
  s.quizzes += 1;
  const pct = total ? Math.round((score / total) * 100) : 0;
  s.bestScore = Math.max(s.bestScore || 0, pct);
  s.bestStreak = Math.max(s.bestStreak || 0, bestStreak);
  save();
}

export function reset() {
  state = { cards: {}, stats: { quizzes: 0, bestScore: 0, bestStreak: 0 } };
  save();
}

// Small preferences (theme, last quiz settings).
const PREFS = "midwest-trees:prefs:v1";
export function getPref(name, fallback) {
  try {
    const p = JSON.parse(safeGet(PREFS)) || {};
    return name in p ? p[name] : fallback;
  } catch {
    return fallback;
  }
}
export function setPref(name, value) {
  let p = {};
  try {
    p = JSON.parse(safeGet(PREFS)) || {};
  } catch {
    /* ignore */
  }
  p[name] = value;
  safeSet(PREFS, JSON.stringify(p));
}
