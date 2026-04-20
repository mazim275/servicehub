import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use((config) => {

  // Determine if this is a Provider route
  const isProviderRoute =
    config.url.startsWith("/provider") ||
    config.url.startsWith("/booking/provider") ||
    (config.url.startsWith("/booking") && config.method.toLowerCase() === "put"); // PUT /booking/:id/status is provider only

  if (isProviderRoute) {
    const providerToken = localStorage.getItem("servicehubProviderToken");
    if (providerToken) {
      config.headers.Authorization = `Bearer ${providerToken}`;
    }
  } else {
    // User routes: POST /booking, GET /booking/me, etc.
    const userToken = localStorage.getItem("servicehubToken");
    if (userToken) {
      config.headers.Authorization = `Bearer ${userToken}`;
    }
  }
  return config;
});

export default API;
