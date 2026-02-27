import { useState } from "react";

const STORAGE_KEY = "assessment_token";

export function useAuth() {
  const [token, setToken] = useState(localStorage.getItem(STORAGE_KEY) || "");
  const [user, setUser] = useState(null);

  function authenticate(nextToken, nextUser) {
    localStorage.setItem(STORAGE_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setToken("");
    setUser(null);
  }

  return { token, user, authenticate, logout };
}
