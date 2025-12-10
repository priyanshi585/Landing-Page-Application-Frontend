export const API_BASE = "https://landing-page-application.vercel.app";

export const assetUrl = (path = "") => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // If path starts with /, remove it and append to API_BASE
  return `${API_BASE}/${path.replace(/^\/+/, "")}`;
};

