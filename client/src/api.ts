// Small helpers for talking to our backend API

const API_URL = "/api";

export type User = {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
};

type AuthResponse = {
  message: string;
  token: string;
  user: User;
};

// Turns failed network/server responses into clear error messages
async function readJson(res: Response) {
  try {
    return await res.json();
  } catch {
    throw new Error("Could not reach the server. Is the backend running?");
  }
}

export async function signup(name: string, email: string, password: string) {
  let res: Response;

  try {
    res = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
  } catch {
    throw new Error("Could not reach the server. Is the backend running?");
  }

  const data = await readJson(res);
  if (!res.ok) {
    throw new Error(data.message || "Signup failed");
  }
  return data as AuthResponse;
}

export async function login(email: string, password: string) {
  let res: Response;

  try {
    res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new Error("Could not reach the server. Is the backend running?");
  }

  const data = await readJson(res);
  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data as AuthResponse;
}

export async function getMe(token: string) {
  let res: Response;

  try {
    res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    throw new Error("Could not reach the server. Is the backend running?");
  }

  const data = await readJson(res);
  if (!res.ok) {
    throw new Error(data.message || "Could not load user");
  }
  return data.user as User;
}

export async function updateProfile(token: string, name: string, email: string) {
  let res: Response;

  try {
    res = await fetch(`${API_URL}/auth/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email }),
    });
  } catch {
    throw new Error("Could not reach the server. Is the backend running?");
  }

  const data = await readJson(res);
  if (!res.ok) {
    throw new Error(data.message || "Could not update profile");
  }
  return data as { message: string; user: User };
}
