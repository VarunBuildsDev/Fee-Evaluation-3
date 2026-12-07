import { createContext, useContext, useState, useEffect, useCallback } from 'react';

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

function readStoredSession() {
  try {
    const localSession = window.localStorage.getItem(SESSION_KEY);
    if (localSession) return JSON.parse(localSession);
    const tempSession = window.sessionStorage.getItem(SESSION_KEY);
    if (tempSession) return JSON.parse(tempSession);
    return null;
  } catch {
    return null;
  }
}

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession());

  useEffect(() => {
    readStoredUsers();
  }, []);

  const persistSession = useCallback((safeUser, rememberMe = true) => {
    setUser(safeUser);
    try {
      if (rememberMe) {
        window.localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
        window.sessionStorage.removeItem(SESSION_KEY);
      } else {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
        window.localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const login = useCallback(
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
      persistSession(safeUser, rememberMe);
      return { ok: true, user: safeUser };
    },
    [persistSession]
  );

  const register = useCallback(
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
      persistSession(safeUser, rememberMe);
      return { ok: true, user: safeUser };
    },
    [persistSession]
  );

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
            ? { ...u, ...updatedUser }
            : u
        );
        window.localStorage.setItem(USERS_KEY, JSON.stringify(users));

        if (window.localStorage.getItem(SESSION_KEY)) {
          window.localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
        } else if (window.sessionStorage.getItem(SESSION_KEY)) {
          window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
        }
      } catch {
        // Ignore storage error
      }

      return updatedUser;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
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

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
