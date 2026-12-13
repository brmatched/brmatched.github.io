const OFFICIAL_REPORTS_API = (
  import.meta.env.VITE_REPORTS_API_URL || 'https://brmatched-online.onrender.com'
).replace(/\/+$/, '');

const VOTER_ID_KEY = 'brmatched_community_voter_id_v1';
const NICK_KEY = 'brmatched_community_nick_v1';
const ADMIN_SESSION_KEY = 'brmatched_community_adm_key_v1';

export function getVoterId() {
  try {
    let id = localStorage.getItem(VOTER_ID_KEY);
    if (!id) {
      id = `v-${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
      localStorage.setItem(VOTER_ID_KEY, id);
    }
    return id;
  } catch {
    return 'v-anon';
  }
}

export function getSavedNick() {
  try {
    return localStorage.getItem(NICK_KEY) || '';
  } catch {
    return '';
  }
}

export function saveNick(name) {
  try {
    if (name && name.trim()) localStorage.setItem(NICK_KEY, name.trim().slice(0, 22));
  } catch {}
}

export function getStoredAdminKey() {
  try {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredAdminKey(key) {
  try {
    if (key) sessionStorage.setItem(ADMIN_SESSION_KEY, key);
    else sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {}
}

async function req(method, path, body = null, adminKey = '') {
  const headers = { Accept: 'application/json' };
  if (body !== null) headers['Content-Type'] = 'application/json';
  if (adminKey) headers['X-Admin-Key'] = adminKey;

  const res = await fetch(`${OFFICIAL_REPORTS_API}${path}`, {
    method,
    headers,
    body: body !== null ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Erro ao comunicar com o servidor (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const reportsApi = {
  baseUrl: OFFICIAL_REPORTS_API,
  listReports: () => req('GET', `/api/reports?voterId=${encodeURIComponent(getVoterId())}`),
  createReport: (payload, adminKey = '') =>
    req('POST', '/api/reports', { ...payload, voterId: getVoterId() }, adminKey),
  addComment: (reportId, payload, adminKey = '') =>
    req('POST', `/api/reports/${reportId}/comments`, { ...payload, voterId: getVoterId() }, adminKey),
  toggleVote: (reportId) =>
    req('POST', `/api/reports/${reportId}/vote`, { voterId: getVoterId() }),
  verifyAdmin: (adminKey) =>
    req('POST', '/api/reports/admin/auth', { adminKey }, adminKey),
  updateReport: (reportId, patch, adminKey) =>
    req('PATCH', `/api/reports/${reportId}`, patch, adminKey),
  deleteReport: (reportId, adminKey) =>
    req('DELETE', `/api/reports/${reportId}`, null, adminKey),
  deleteComment: (reportId, commentId, adminKey) =>
    req('DELETE', `/api/reports/${reportId}/comments/${commentId}`, null, adminKey),
  importBackup: (backupData, adminKey) =>
    req('POST', '/api/reports/admin/import', backupData, adminKey),
};
