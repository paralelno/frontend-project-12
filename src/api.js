const API_BASE = "/api/v1";

const getToken = () => localStorage.getItem("hexlet_token");
const getUsername = () => localStorage.getItem("hexlet_username");

const request = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });

  if (!response.ok) {
    let message = `Ошибка ${response.status}`;
    try {
      const body = await response.json();
      if (body.message) message = body.message;
    } catch {
      // без тела ответа
    }
    throw new Error(message);
  }

  return response.json();
};

export const api = {
  async signup(username, password) {
    const data = await request("/signup", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    localStorage.setItem("hexlet_token", data.token);
    localStorage.setItem("hexlet_username", data.username);
    return data;
  },

  async login(username, password) {
    const data = await request("/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    localStorage.setItem("hexlet_token", data.token);
    localStorage.setItem("hexlet_username", data.username);
    return data;
  },

  logout() {
    localStorage.removeItem("hexlet_token");
    localStorage.removeItem("hexlet_username");
  },

  getChannels: () => request("/channels"),
  createChannel: (name) => request("/channels", { method: "POST", body: JSON.stringify({ name }) }),
  editChannel: (id, name) => request(`/channels/${id}`, { method: "PATCH", body: JSON.stringify({ name }) }),
  removeChannel: (id) => request(`/channels/${id}`, { method: "DELETE" }),

  getMessages: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/messages${query ? `?${query}` : ""}`);
  },
  sendMessage: (body) => request("/messages", { method: "POST", body: JSON.stringify({ body, channelId: "1", username: getUsername() }) }),
  editMessage: (id, body) => request(`/messages/${id}`, { method: "PATCH", body: JSON.stringify({ body }) }),
  removeMessage: (id) => request(`/messages/${id}`, { method: "DELETE" }),
};
