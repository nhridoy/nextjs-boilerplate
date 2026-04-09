import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18nRouting = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const isProdDomain = process.env.NEXT_PUBLIC_ENV === "prod";

  // ✅ Skip middleware for robots.txt and sitemap.xml for production
  if (
    isProdDomain &&
    (pathname === "/robots.txt" || pathname === "/sitemap.xml")
  ) {
    return NextResponse.next();
  }

  // ✅ Run next-intl middleware (default language detection etc.)
  return handleI18nRouting(request);
}

export const config = {
  matcher: [
    "/((?!api|trpc|_next|_vercel|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)", //NOSONAR
  ],
};
