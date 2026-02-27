const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api/v1";

async function request(path, { method = "GET", token, body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      data.message ||
      data.errors?.[0]?.msg ||
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
}

export const authApi = {
  register(payload) {
    return request("/auth/register", { method: "POST", body: payload });
  },
  login(payload) {
    return request("/auth/login", { method: "POST", body: payload });
  },
};

export const taskApi = {
  list(token) {
    return request("/tasks", { token });
  },
  create(token, payload) {
    return request("/tasks", { method: "POST", token, body: payload });
  },
  update(token, id, payload) {
    return request(`/tasks/${id}`, { method: "PUT", token, body: payload });
  },
  remove(token, id) {
    return request(`/tasks/${id}`, { method: "DELETE", token });
  },
};
