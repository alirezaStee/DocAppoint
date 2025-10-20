// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
// import createIntlMiddleware from "next-intl/middleware";
// import { routing } from "./i18n/routing";
// import { jwtVerify } from "jose";

// const intlMiddleware = createIntlMiddleware(routing);

// const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME || "auth_token";
// const PUBLIC_ROUTES = ["/auth/doctor/login", "/api"];

// export const config = {
//   matcher: ["/((?!api|_next|.*\\..*).*)"],
// };

// function redirectToLogin(request: NextRequest, locale: string): NextResponse {
//   const loginUrl = new URL(`/${locale}/auth/doctor/login`, request.nextUrl.origin);
//   loginUrl.searchParams.set("from", request.nextUrl.pathname);
//   return NextResponse.redirect(loginUrl);
// }

// function extractLocale(pathname: string): string | null {
//   const localeRegex = /^\/([a-z]{2})(\/|$)/;
//   const match = pathname.match(localeRegex);
//   return match ? match[1] : null;
// }

// export default async function middleware(request: NextRequest) {
//   const pathname = request.nextUrl.pathname;
//   const locale = extractLocale(pathname) || routing.defaultLocale;
  
//   // 1. Skip authentication for public routes
//   if (PUBLIC_ROUTES.some(route => pathname.includes(route))) {
//     return intlMiddleware(request);
//   }

//   // 2. Handle doctor routes authentication
//   if (pathname.startsWith(`/${locale}/doctor`) || 
//       (locale === routing.defaultLocale && pathname.startsWith("/doctor"))) {
    
//     const token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    
//     // 2.1. Redirect to login if no token
//     if (!token) {
//       return redirectToLogin(request, locale);
//     }

//     try {
//       // 2.2. Verify JWT token
//       const alg = process.env.AUTH_JWT_ALG || "RS256";
//       let payload;

//       if (alg === "RS256") {
//         const publicKeyPem = process.env.AUTH_JWT_PUBLIC_KEY;
//         if (!publicKeyPem) throw new Error("Missing public key");

//         const { importSPKI } = await import("jose");
//         const jwk = await importSPKI(publicKeyPem, alg);
//         ({ payload } = await jwtVerify(token, jwk));
//       } else {
//         const secret = process.env.AUTH_JWT_SECRET;
//         if (!secret) throw new Error("Missing secret");
        
//         ({ payload } = await jwtVerify(
//           token,
//           new TextEncoder().encode(secret)
//         ));
//       }

//       // 2.3. Check user role
//       if (payload?.role !== "doctor") {
//         return redirectToLogin(request, locale);
//       }

//       // 2.4. Add user ID to headers
//       const response = intlMiddleware(request);
//       if (payload.sub) response.headers.set("x-user-id", String(payload.sub));
//       return response;
      
//     } catch (err) {
//       console.error("Authentication failed:", err);
//       const response = redirectToLogin(request, locale);
//       response.cookies.delete(AUTH_COOKIE_NAME);
//       return response;
//     }
//   }

//   // 3. For all other routes, use next-intl middleware
//   return intlMiddleware(request);
// }


import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';
 
export default createMiddleware(routing);
 
export const config = {
  // Match all pathnames except for
  // - … if they start with /api, /trpc, /_next or /_vercel
  // - … the ones containing a dot (e.g. favicon.ico)
  matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)'
}