import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  const response = NextResponse.next();

  // 2. Simulate "Refreshing" a cookie
  // We set a cookie named 'last-refresh' with the current time
  const now = new Date().toUTCString();

  response.cookies.set({
    name: "last-refresh",
    value: "test--------------",
    path: "/",
    httpOnly: true, // Security best practice
  });

  return response;
}

// Only run on the home page for this test
// export const config = {
//   matcher: "/",
// };
