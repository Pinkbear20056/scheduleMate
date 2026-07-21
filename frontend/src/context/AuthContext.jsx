import { createContext, useContext, useEffect, useState } from "react";
import { decodeToken } from "../utils/jwt.js";
import { TOKEN_KEY } from "../api/client.js";
import { getMe } from "../api/auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // /me is the source of truth for name + grid range; the JWT only bootstraps id/name
  const refreshMe = () => {
    getMe()
      .then(({ user: me }) =>
        setUser((prev) =>
          prev
            ? { ...prev, name: me.name, gridStartHour: me.gridStartHour, gridEndHour: me.gridEndHour }
            : prev
        )
      )
      .catch(() => {});
  };

  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (stored) {
      const payload = decodeToken(stored);
      if (payload && payload.exp * 1000 > Date.now()) {
        setUser({ id: payload.id, name: payload.name });
        setToken(stored);
        refreshMe();
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = (newToken) => {
    const payload = decodeToken(newToken);
    if (!payload) return;
    localStorage.setItem(TOKEN_KEY, newToken);
    setUser({ id: payload.id, name: payload.name });
    setToken(newToken);
    refreshMe();
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setToken(null);
  };

  const updateUser = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
