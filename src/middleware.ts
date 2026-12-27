import { NextResponse, type NextRequest } from "next/server";
import { legacyDestination, stripTrailingSlash } from "@/lib/legacy";

/**
 * One hop for every legacy URL, with or without a trailing slash.
 * Next's default trailing-slash redirect would otherwise send `/about-us/` to `/about-us` first.
 * Use the standard URL API: NextURL re-applies a trailing slash from the incoming request.
 */
function redirectTo(request: NextRequest, pathname: string) {
  const url = new URL(request.url);
  url.pathname = pathname;
  return NextResponse.redirect(url, 308);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const dest = legacyDestination(pathname);
  if (dest) return redirectTo(request, dest);
  const stripped = stripTrailingSlash(pathname);
  if (stripped !== pathname) return redirectTo(request, stripped);
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
