import { authClient } from "@/lib/auth-client";

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const headers = new Headers(options.headers);

  // 1. Fetch session to ensure valid auth state
  const { data: sessionData } = await authClient.getSession();

  // 2. Extract token
  // BetterAuth typically stores the session token in cookies.
  // In a browser environment, we can extract it directly to pass as a Bearer token.
  let token = "";
  
  if (typeof document !== "undefined") {
    const cookies = document.cookie.split("; ");
    // The default cookie name for BetterAuth session
    const sessionCookie = cookies.find(row => row.startsWith("better-auth.session_token="));
    if (sessionCookie) {
      token = sessionCookie.split("=")[1];
    }
  }

  // 3. Attach Authorization: Bearer header if token exists
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Set default Content-Type for JSON
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // 4. Perform the fetch
  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || errorData.message || `API Error: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
