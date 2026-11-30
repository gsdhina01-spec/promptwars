import { SAMPLE_ISSUES, STORAGE_KEY } from '../constants/issues';

/**
 * Load issues from localStorage, seeding sample issues only on first visit.
 */
export function loadIssues() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return SAMPLE_ISSUES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return SAMPLE_ISSUES;
    }
    return parsed;
  } catch {
    return SAMPLE_ISSUES;
  }
}

/**
 * Persist issues array to localStorage safely.
 */
export function saveIssues(issues) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

/**
 * Format an ISO timestamp into a concise local date/time string.
 */
export function formatDateTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}
