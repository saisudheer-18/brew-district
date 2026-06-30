export function getLocalData(key) {
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setLocalData(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function removeLocalData(key) {
  window.localStorage.removeItem(key);
}
