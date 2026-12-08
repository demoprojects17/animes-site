import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/server/auth/session";

const intlMiddleware = createMiddleware(routing);

const AUTH_ROUTES = ["/login", "/register"];

function extractLocaleAndPath(pathname: string): {
  locale: string;
  pathWithoutLocale: string;
} {
  for (const loc of routing.locales) {
    if (pathname === `/${loc}`) {
      return { locale: loc, pathWithoutLocale: "/" };
    }
    if (pathname.startsWith(`/${loc}/`)) {
      return { locale: loc, pathWithoutLocale: pathname.slice(loc.length + 1) };
    }
  }
  return { locale: routing.defaultLocale, pathWithoutLocale: pathname };
}

function isAuthRoute(pathWithoutLocale: string): boolean {
  return AUTH_ROUTES.some(
    (route) =>
      pathWithoutLocale === route || pathWithoutLocale.startsWith(`${route}/`)
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { locale, pathWithoutLocale } = extractLocaleAndPath(pathname);

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  const authPage = isAuthRoute(pathWithoutLocale);

  if (!session && !authPage) {
    const loginUrl = new URL(`/${locale}/login`, request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (session && authPage) {
    const homeUrl = new URL(`/${locale}`, request.url);
    return NextResponse.redirect(homeUrl);
  }

  return intlMiddleware(request);
}

export const proxyConfig = {
  matcher: ["/((?!api|_next|_vercel|posters|.*\\..*).*)"],
};
