import { proxy } from "./proxy";

export const middleware = proxy;

export const config = {
  matcher: ["/((?!api|_next|_vercel|posters|.*\\..*).*)"],
};
