const rawApiUrl = import.meta.env.VITE_API_URL;
export const API_BASE_URL = rawApiUrl?.trim()?.length
  ? rawApiUrl
  : "http://localhost:3000";

const getApiUrl = (path: string) =>
  new URL(path.replace(/^\//, ""), API_BASE_URL).toString();

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const url = getApiUrl(path);
  const response = await fetch(url, init);
  const contentType = response.headers.get("content-type") ?? "";
  const body = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      typeof body === "object" && body !== null && "message" in body
        ? String((body as any).message)
        : String(body || response.statusText || "Request failed");
    throw new Error(`${response.status} ${message}`);
  }

  return body as T;
}
