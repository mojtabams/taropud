// src/proxy.ts   (replaces middleware.ts in Next.js 16)
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // skip API routes, Next.js internals and files with an extension
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
