const USER_STORAGE_KEY = 'velocehub_user';
const BOOKINGS_STORAGE_KEY = 'velocehub_bookings';
const SAVED_CREATORS_STORAGE_KEY = 'velocehub_saved_creators';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function getStoredUser() {
  return readJson(USER_STORAGE_KEY, null);
}

export function saveStoredUser(user) {
  writeJson(USER_STORAGE_KEY, user);
}

export function clearStoredUser() {
  try {
    localStorage.removeItem(USER_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function getStoredBookings() {
  const data = readJson(BOOKINGS_STORAGE_KEY, []);
  return Array.isArray(data) ? data : [];
}

export function saveStoredBookings(bookings) {
  writeJson(BOOKINGS_STORAGE_KEY, bookings);
}

export function getStoredSavedCreators() {
  const data = readJson(SAVED_CREATORS_STORAGE_KEY, []);
  return Array.isArray(data) ? data : [];
}

export function saveStoredSavedCreators(ids) {
  writeJson(SAVED_CREATORS_STORAGE_KEY, ids);
}
