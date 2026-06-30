export function loadItem(key) {
  const item = window.localStorage.getItem(key);
  if (!item) return null;
  try {
    return JSON.parse(item);
  } catch {
    return null;
  }
}

export function saveItem(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function removeItem(key) {
  window.localStorage.removeItem(key);
}
