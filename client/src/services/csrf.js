import { api } from "./api";

let cachedCsrfToken = null;

export async function ensureCsrfToken(force = false) {
  if (cachedCsrfToken && !force) return cachedCsrfToken;
  const { data } = await api.get("/auth/csrf-token");
  cachedCsrfToken = data.csrfToken;
  api.defaults.headers.common["x-csrf-token"] = cachedCsrfToken;
  return cachedCsrfToken;
}
