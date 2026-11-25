// Small wrapper around localStorage that never crashes the app.
// If storage is blocked (private mode, disabled cookies) it keeps data in memory for this visit.
// Keys used by the app: 'prefs', 'favs' ({clubs:[], promoters:[]}), 'myReports' ({clubId:[report]}).

export function createStore(storage) {
  const memory = new Map();
  const PREFIX = 'nachtplan:';
  return {
    get(key, fallback = null) {
      try {
        const raw = storage?.getItem(PREFIX + key);
        if (raw != null) return JSON.parse(raw);
      } catch (e) { /* fall through to memory */ }
      return memory.has(key) ? memory.get(key) : fallback;
    },
    set(key, value) {
      memory.set(key, value);
      try { storage?.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* memory only */ }
    },
    clear() {
      memory.clear();
      try { for (const k of ['prefs', 'favs', 'myReports']) storage?.removeItem(PREFIX + k); } catch (e) {}
    }
  };
}

let ls;
try { ls = globalThis.localStorage; } catch (e) { ls = undefined; }
export const store = createStore(ls);
