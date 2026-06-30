export function createToken(payload) {
  return btoa(JSON.stringify({ ...payload, createdAt: Date.now() }));
}

export function parseToken(token) {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
}
