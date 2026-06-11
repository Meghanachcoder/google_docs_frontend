import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

export async function getUsers() {
  const response = await api.get("/users");
  return response.data;
}

export async function getDocuments(userId) {
  const response = await api.get("/documents", {
    params: { userId },
  });
  return response.data;
}

export async function getDocument(documentId, userId) {
  const response = await api.get(`/documents/${documentId}`, {
    params: { userId },
  });
  return response.data;
}

export async function createDocument(ownerId) {
  const response = await api.post("/documents", {
    ownerId,
    title: "Untitled document",
    content: "",
  });
  return response.data;
}

export async function saveDocument(documentId, payload) {
  const response = await api.post(`/documents/${documentId}/save`, payload);
  return response.data;
}

export async function shareDocument(documentId, ownerId, userIdToShareWith) {
  const response = await api.post(`/documents/${documentId}/share`, {
    ownerId,
    userIdToShareWith,
  });
  return response.data;
}

export async function uploadFile({ file, ownerId, documentId }) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("ownerId", ownerId);

  if (documentId) {
    formData.append("documentId", documentId);
  }

  const response = await api.post("/uploads", formData);

  return response.data;
}
