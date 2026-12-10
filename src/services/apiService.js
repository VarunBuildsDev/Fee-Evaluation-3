import { getApiBaseUrl } from '../utils/env';

/**
 * Reusable Fetch API client for the Student Survival Kit Express + MySQL backend.
 * Returns { ok, status, data, error, offline } cleanly so UI components never crash.
 */
export async function apiRequest(path, { method = 'GET', body = null, token = null } = {}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return { ok: false, status: 0, data: null, error: 'Backend URL disabled.', offline: true };
  }

  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        data,
        error: data?.error || `Request failed with status ${response.status}.`,
        offline: false,
      };
    }

    return { ok: true, status: response.status, data, error: null, offline: false };
  } catch {
    return {
      ok: false,
      status: 0,
      data: null,
      error: 'Could not reach Express + MySQL server. Make sure backend is running on port 5000.',
      offline: true,
    };
  }
}

// Auth & Profile API
export const authApi = {
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  getProfile: (token) => apiRequest('/auth/profile', { token }),
  updateProfile: (payload, token) => apiRequest('/auth/profile', { method: 'PUT', body: payload, token }),
};

// Tasks CRUD API
export const tasksApi = {
  list: (token) => apiRequest('/tasks', { token }),
  create: (payload, token) => apiRequest('/tasks', { method: 'POST', body: payload, token }),
  update: (id, payload, token) => apiRequest(`/tasks/${id}`, { method: 'PUT', body: payload, token }),
  toggle: (id, token) => apiRequest(`/tasks/${id}/toggle`, { method: 'PATCH', token }),
  remove: (id, token) => apiRequest(`/tasks/${id}`, { method: 'DELETE', token }),
};

// Notes CRUD API
export const notesApi = {
  list: (token) => apiRequest('/notes', { token }),
  create: (payload, token) => apiRequest('/notes', { method: 'POST', body: payload, token }),
  update: (id, payload, token) => apiRequest(`/notes/${id}`, { method: 'PUT', body: payload, token }),
  togglePin: (id, token) => apiRequest(`/notes/${id}/pin`, { method: 'PATCH', token }),
  remove: (id, token) => apiRequest(`/notes/${id}`, { method: 'DELETE', token }),
};

// Study Sessions CRUD API
export const studySessionsApi = {
  list: (token) => apiRequest('/study-sessions', { token }),
  create: (payload, token) => apiRequest('/study-sessions', { method: 'POST', body: payload, token }),
  update: (id, payload, token) => apiRequest(`/study-sessions/${id}`, { method: 'PUT', body: payload, token }),
  toggle: (id, token) => apiRequest(`/study-sessions/${id}/toggle`, { method: 'PATCH', token }),
  remove: (id, token) => apiRequest(`/study-sessions/${id}`, { method: 'DELETE', token }),
};

// Analytics & Activity Log API
export const analyticsApi = {
  getSummary: (token) => apiRequest('/analytics/summary', { token }),
  getActivityLog: (token) => apiRequest('/analytics/activity-log', { token }),
  getSubjects: () => apiRequest('/analytics/subjects'),
};
