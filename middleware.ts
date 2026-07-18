import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  try {
    // Check if the user is authenticated by calling the BetterAuth get-session endpoint
    const response = await fetch(new URL("/api/auth/get-session", request.nextUrl.origin).toString(), {
      headers: {
        cookie: request.headers.get("cookie") || "",
      },
    });

    const sessionData = await response.json().catch(() => null);

    // If there is no valid session, redirect to the login page
    if (!sessionData || !sessionData.session) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    // Fallback in case of an error fetching the session
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: [
    "/items/:path*",
    "/plant-doctor/:path*",
    "/matchmaker/:path*",
  ],
};
