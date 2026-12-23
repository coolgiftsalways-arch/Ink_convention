/*
  Express (backend/server.js) serves both this React build and the API, so
  requests are same-origin by default: "" + "/api/...".

  In development the Vite proxy forwards /api and /uploads to the backend.

  Only set VITE_API_URL at build time if the API is on a DIFFERENT domain.
*/
export const API_URL = import.meta.env.DEV
  ? ""
  : String(import.meta.env.VITE_API_URL || "")
      .trim()
      .replace(/\/+$/, "");
