import { authClient } from "@/lib/auth-client";

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const headers = new Headers(options.headers);

  // Get a signed JWT from BetterAuth's jwt plugin (/api/auth/token endpoint)
  let token = "";
  try {
    const tokenResult = await (authClient as any).token();
    if (tokenResult?.data?.token) {
      token = tokenResult.data.token;
    }
  } catch {
    // no token — request goes unauthenticated
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Don't manually set Content-Type for FormData — browser handles boundary
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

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
