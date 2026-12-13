const API_BASE_URL = "http://localhost:8081";

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  const isFormData = options.body instanceof FormData;

  if (!isFormData && options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || "Request failed");
  }

  return data;
}

export function imageUrl(fileName) {
  return `${API_BASE_URL}/images/${encodeURIComponent(fileName)}`;
}

export const login = (body) =>
  apiRequest("/admin/login", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const logout = () =>
  apiRequest("/admin/logout", {
    method: "POST",
  });

export const register = (body) =>
  apiRequest("/user", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const getUsers = () => apiRequest("/user/list");

export const getUser = (userId) => apiRequest(`/user/${userId}`);

export const getPhotosOfUser = (userId) =>
  apiRequest(`/photosOfUser/${userId}`);

export const addComment = (photoId, comment) =>
  apiRequest(`/commentsOfPhoto/${photoId}`, {
    method: "POST",
    body: JSON.stringify({ comment }),
  });

export const uploadPhoto = (file) => {
  const formData = new FormData();
  formData.append("photo", file);

  return apiRequest("/photos/new", {
    method: "POST",
    body: formData,
  });
};
