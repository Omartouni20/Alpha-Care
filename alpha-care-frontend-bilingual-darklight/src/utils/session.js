export function getSessionId() {
  const key = 'alphaCareSessionId';
  let value = sessionStorage.getItem(key);
  if (!value) {
    value = `session_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(key, value);
  }
  return value;
}
