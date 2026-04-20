# Routing

## Route Structure

All application routes live under `/dashboard`. There are no top-level feature routes.

```
/                          → public landing page (or redirect to /dashboard)
/sign-in                   → Clerk sign-in (public)
/sign-up                   → Clerk sign-up (public)
/dashboard                 → authenticated root
/dashboard/[feature]/...   → all app features
```

## Route Protection

All `/dashboard` routes (and any sub-routes) are protected — unauthenticated users are redirected to sign-in automatically via Next.js middleware.

Protection is implemented in `src/middleware.ts` using `clerkMiddleware`. Do NOT add per-page auth checks; the middleware handles it globally.

```ts
// src/middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

## Adding New Routes

- Place new pages under `src/app/dashboard/[feature]/page.tsx`.
- No additional auth wiring is needed — middleware protects everything outside the public matcher.
- Follow the server component conventions in `docs/server-components.md` when creating new route segments.

## Rules Summary

| Concern | Approach |
|---|---|
| Feature routes | Always nested under `/dashboard` |
| Route protection | `clerkMiddleware` in `src/middleware.ts` |
| Per-page auth guards | Not permitted — middleware handles it |
| Public routes | `/`, `/sign-in(.*)`, `/sign-up(.*)` only |
