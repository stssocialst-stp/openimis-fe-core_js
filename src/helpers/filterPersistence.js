/**
 * Helpers for persisting Searcher filters in sessionStorage and optionally
 * syncing them with the browser URL query string.
 */

const STORAGE_PREFIX = "openimis_filters_";

export function loadPersistedFilters(searcherKey, defaultFilters = {}, syncUrl = false) {
  let result = { ...defaultFilters };

  if (searcherKey && typeof window !== "undefined" && window.sessionStorage) {
    try {
      const raw = window.sessionStorage.getItem(`${STORAGE_PREFIX}${searcherKey}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          result = { ...result, ...parsed };
        }
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  if (syncUrl && typeof window !== "undefined" && window.location) {
    try {
      const params = new URLSearchParams(window.location.search);
      params.forEach((value, key) => {
        if (value === "true") result[key] = true;
        else if (value === "false") result[key] = false;
        else result[key] = value;
      });
    } catch (e) {
      // Ignore URL parse errors
    }
  }

  return result;
}

export function savePersistedFilters(searcherKey, filters = {}, syncUrl = false) {
  if (searcherKey && typeof window !== "undefined" && window.sessionStorage) {
    try {
      window.sessionStorage.setItem(`${STORAGE_PREFIX}${searcherKey}`, JSON.stringify(filters));
    } catch (e) {
      // Ignore storage errors
    }
  }

  if (syncUrl && typeof window !== "undefined" && window.history && window.location) {
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, val]) => {
        if (val !== null && val !== undefined && val !== "" && typeof val !== "object") {
          params.set(key, String(val));
        }
      });
      const qs = params.toString();
      const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash || ""}`;
      window.history.replaceState(null, "", nextUrl);
    } catch (e) {
      // Ignore history errors
    }
  }
}

export function clearPersistedFilters(searcherKey, syncUrl = false) {
  if (searcherKey && typeof window !== "undefined" && window.sessionStorage) {
    try {
      window.sessionStorage.removeItem(`${STORAGE_PREFIX}${searcherKey}`);
    } catch (e) {
      // Ignore storage errors
    }
  }

  if (syncUrl && typeof window !== "undefined" && window.history && window.location) {
    try {
      const nextUrl = `${window.location.pathname}${window.location.hash || ""}`;
      window.history.replaceState(null, "", nextUrl);
    } catch (e) {
      // Ignore history errors
    }
  }
}
