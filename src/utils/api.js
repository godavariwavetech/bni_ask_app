import axios from "axios";
import { baseURL } from "../config/config";
import { store } from "../redux/store";
import { preloadImages } from "../components/CachedImage";

const api = axios.create({
  baseURL,
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    try {
      const state = store.getState(); 
      const token = state.Auth?.token; 

      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Error retrieving auth token from Redux:", error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Collect image URLs (http(s) ending in an image extension) from a response body.
const collectImageUrls = (value, urls = [], depth = 0) => {
  if (depth > 6 || value == null) return urls;
  if (typeof value === "string") {
    if (/^https?:\/\/\S+\.(png|jpe?g|webp|gif)(\?\S*)?$/i.test(value)) urls.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectImageUrls(v, urls, depth + 1));
  } else if (typeof value === "object") {
    Object.values(value).forEach((v) => collectImageUrls(v, urls, depth + 1));
  }
  return urls;
};

// Start downloading images as soon as the API returns, so they're already in
// the image cache by the time the screen renders them.
api.interceptors.response.use((response) => {
  try {
    preloadImages(collectImageUrls(response.data).slice(0, 60));
  } catch (e) {
    // preloading is best-effort
  }
  return response;
});

export default api;
