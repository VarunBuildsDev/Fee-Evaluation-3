import { createContext, useContext, useState, useEffect, useCallback } from 'react';
<<<<<<< HEAD
import { authApi } from '../services/apiService';
import { getApiBaseUrl } from '../utils/env';
=======
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f

const AuthContext = createContext(null);

const USERS_KEY = 'ssk_users';
const SESSION_KEY = 'ssk_session';

const DEMO_USER = {
  id: 'stu-demo-1',
  name: 'Aarav Sharma',
  email: 'demo@college.edu',
  branch: 'B.Tech CSE (AI/ML)',
  semester: 3,
  rollNo: '24CSE-AIML-042',
  goal: 'Maintain 8.5+ CGPA & build full-stack React projects',
  password: 'student123',
};

function readStoredUsers() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) {
      const initial = [DEMO_USER];
      window.localStorage.setItem(USERS_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEMO_USER];
  } catch {
    return [DEMO_USER];
  }
}

<<<<<<< HEAD
function normalizeSessionPayload(parsed) {
  if (!parsed || typeof parsed !== 'object') return { user: null, token: null };
  if (parsed.user && typeof parsed.user === 'object') {
    return { user: parsed.user, token: parsed.token || null };
  }
  if (parsed.email || parsed.id) {
    return { user: parsed, token: null };
  }
  return { user: null, token: null };
}

function readStoredSession() {
  try {
    const localSession = window.localStorage.getItem(SESSION_KEY);
    if (localSession) return normalizeSessionPayload(JSON.parse(localSession));
    const tempSession = window.sessionStorage.getItem(SESSION_KEY);
    if (tempSession) return normalizeSessionPayload(JSON.parse(tempSession));
    return { user: null, token: null };
  } catch {
    return { user: null, token: null };
=======
function readStoredSession() {
  try {
    const localSession = window.localStorage.getItem(SESSION_KEY);
    if (localSession) return JSON.parse(localSession);
    const tempSession = window.sessionStorage.getItem(SESSION_KEY);
    if (tempSession) return JSON.parse(tempSession);
    return null;
  } catch {
    return null;
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
  }
}

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
<<<<<<< HEAD
  const [session, setSession] = useState(() => readStoredSession());
  const user = session.user;
  const token = session.token;
=======
  const [user, setUser] = useState(() => readStoredSession());
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f

  useEffect(() => {
    readStoredUsers();
  }, []);

<<<<<<< HEAD
  const persistSession = useCallback((safeUser, authToken = null, rememberMe = true) => {
    const payload = { user: safeUser, token: authToken };
    setSession(payload);
    try {
      if (rememberMe) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
        window.sessionStorage.removeItem(SESSION_KEY);
      } else {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
=======
  const persistSession = useCallback((safeUser, rememberMe = true) => {
    setUser(safeUser);
    try {
      if (rememberMe) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
        window.sessionStorage.removeItem(SESSION_KEY);
      } else {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

<<<<<<< HEAD
  // Verify existing JWT token against Express + MySQL on reload
  useEffect(() => {
    if (!token || !getApiBaseUrl()) return;
    let cancelled = false;
    authApi.getProfile(token).then((res) => {
      if (cancelled) return;
      if (res.ok && res.data?.user) {
        setSession((prev) => ({ ...prev, user: res.data.user }));
      } else if (res.status === 401) {
        setSession({ user: null, token: null });
        try {
          window.localStorage.removeItem(SESSION_KEY);
          window.sessionStorage.removeItem(SESSION_KEY);
        } catch {
          // Ignore storage errors
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const localLoginFallback = useCallback(
=======
  const login = useCallback(
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    ({ email, password, rememberMe = true }) => {
      const users = readStoredUsers();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const matched = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.password === password
      );

      if (!matched) {
        return {
          ok: false,
          error: 'Invalid email or password. Try demo@college.edu / student123.',
        };
      }

      const safeUser = sanitizeUser(matched);
<<<<<<< HEAD
      persistSession(safeUser, null, rememberMe);
      return { ok: true, user: safeUser, mode: 'local' };
=======
      persistSession(safeUser, rememberMe);
      return { ok: true, user: safeUser };
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    },
    [persistSession]
  );

<<<<<<< HEAD
  const login = useCallback(
    async ({ email, password, rememberMe = true }) => {
      if (!getApiBaseUrl()) {
        return localLoginFallback({ email, password, rememberMe });
      }

      const res = await authApi.login({ email, password });
      if (res.ok && res.data?.user) {
        persistSession(res.data.user, res.data.token || null, rememberMe);
        return { ok: true, user: res.data.user, mode: 'mysql' };
      }

      if (res.offline) {
        return localLoginFallback({ email, password, rememberMe });
      }

      return {
        ok: false,
        error: res.error || 'Invalid email or password.',
      };
    },
    [localLoginFallback, persistSession]
  );

  const localRegisterFallback = useCallback(
=======
  const register = useCallback(
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    ({ name, email, branch, semester, rollNo, password, rememberMe = true }) => {
      const users = readStoredUsers();
      const cleanEmail = String(email || '').trim().toLowerCase();

      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }

      const newUser = {
        id: `stu-${Date.now()}`,
        name: name.trim(),
        email: cleanEmail,
        branch: branch.trim(),
        semester: Number(semester),
        rollNo: (rollNo || '').trim() || `24CSE-${Math.floor(100 + Math.random() * 899)}`,
        goal: 'Stay consistent with classes, labs, and projects.',
        password,
      };

      const updatedUsers = [...users, newUser];
      try {
        window.localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
      } catch {
        // Ignore storage error
      }

      const safeUser = sanitizeUser(newUser);
<<<<<<< HEAD
      persistSession(safeUser, null, rememberMe);
      return { ok: true, user: safeUser, mode: 'local' };
=======
      persistSession(safeUser, rememberMe);
      return { ok: true, user: safeUser };
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    },
    [persistSession]
  );

<<<<<<< HEAD
  const register = useCallback(
    async ({ name, email, branch, semester, rollNo, password, rememberMe = true }) => {
      if (!getApiBaseUrl()) {
        return localRegisterFallback({ name, email, branch, semester, rollNo, password, rememberMe });
      }

      const res = await authApi.register({ name, email, branch, semester, rollNo, password });
      if (res.ok && res.data?.user) {
        persistSession(res.data.user, res.data.token || null, rememberMe);
        return { ok: true, user: res.data.user, mode: 'mysql' };
      }

      if (res.offline) {
        return localRegisterFallback({ name, email, branch, semester, rollNo, password, rememberMe });
      }

      return {
        ok: false,
        error: res.error || 'Could not register student account.',
      };
    },
    [localRegisterFallback, persistSession]
  );

  const updateProfileLocal = useCallback((updates) => {
    let savedUser = null;
    setSession((prev) => {
      if (!prev.user) return prev;
      const cur = prev.user;
      const updatedUser = {
        ...cur,
        name: updates.name !== undefined ? updates.name.trim() : cur.name,
        branch: updates.branch !== undefined ? updates.branch.trim() : cur.branch,
        semester: updates.semester !== undefined ? Number(updates.semester) : cur.semester,
        rollNo: updates.rollNo !== undefined ? updates.rollNo.trim() : cur.rollNo,
        goal: updates.goal !== undefined ? updates.goal.trim() : cur.goal,
      };
      savedUser = updatedUser;
      const payload = { user: updatedUser, token: prev.token };

      try {
        const users = readStoredUsers().map((u) =>
          u.id === cur.id || u.email.toLowerCase() === cur.email.toLowerCase()
=======
  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updatedUser = {
        ...prev,
        name: updates.name !== undefined ? updates.name.trim() : prev.name,
        branch: updates.branch !== undefined ? updates.branch.trim() : prev.branch,
        semester: updates.semester !== undefined ? Number(updates.semester) : prev.semester,
        rollNo: updates.rollNo !== undefined ? updates.rollNo.trim() : prev.rollNo,
        goal: updates.goal !== undefined ? updates.goal.trim() : prev.goal,
      };

      try {
        const users = readStoredUsers().map((u) =>
          u.id === prev.id || u.email.toLowerCase() === prev.email.toLowerCase()
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
            ? { ...u, ...updatedUser }
            : u
        );
        window.localStorage.setItem(USERS_KEY, JSON.stringify(users));

        if (window.localStorage.getItem(SESSION_KEY)) {
<<<<<<< HEAD
          window.localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
        } else if (window.sessionStorage.getItem(SESSION_KEY)) {
          window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
=======
          window.localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
        } else if (window.sessionStorage.getItem(SESSION_KEY)) {
          window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
        }
      } catch {
        // Ignore storage error
      }

<<<<<<< HEAD
      return payload;
    });
    return { ok: true, user: savedUser, mode: 'local' };
  }, []);

  const updateProfile = useCallback(
    async (updates) => {
      if (!token || !getApiBaseUrl()) {
        return updateProfileLocal(updates);
      }

      const res = await authApi.updateProfile(updates, token);
      if (res.ok && res.data?.user) {
        const remember = Boolean(window.localStorage.getItem(SESSION_KEY));
        persistSession(res.data.user, token, remember);
        return { ok: true, user: res.data.user, mode: 'mysql' };
      }

      if (res.offline) {
        return updateProfileLocal(updates);
      }

      return { ok: false, error: res.error || 'Could not update profile.' };
    },
    [persistSession, token, updateProfileLocal]
  );

  const logout = useCallback(() => {
    setSession({ user: null, token: null });
=======
      return updatedUser;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
    try {
      window.localStorage.removeItem(SESSION_KEY);
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
<<<<<<< HEAD
        token,
        authMode: token ? 'mysql' : 'local',
=======
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
        isAuthenticated: Boolean(user),
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

<<<<<<< HEAD
export function useOptionalAuth() {
  return useContext(AuthContext);
}

=======
>>>>>>> 8430e0282958c7e704562f0da868b885b242dd2f
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
