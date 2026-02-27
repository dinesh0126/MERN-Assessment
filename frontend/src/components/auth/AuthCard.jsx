import { useState } from "react";
import { authApi } from "../../services/api";

export default function AuthCard({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload =
        mode === "register" ? { name, email, password } : { email, password };
      const result =
        mode === "register"
          ? await authApi.register(payload)
          : await authApi.login(payload);
      onAuthenticated(result.token, result.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card auth-card">
      <h1>Task Manager</h1>
      <p className="subtle">Connects to your `/api/v1/auth` and `/api/v1/tasks` APIs.</p>
      <div className="tabs">
        <button
          className={mode === "login" ? "active" : ""}
          type="button"
          onClick={() => setMode("login")}
        >
          Login
        </button>
        <button
          className={mode === "register" ? "active" : ""}
          type="button"
          onClick={() => setMode("register")}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === "register" && (
          <label>
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              minLength={2}
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={6}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button disabled={loading} type="submit">
          {loading ? "Please wait..." : mode === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
}
