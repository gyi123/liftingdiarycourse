# Authentication

## Provider: Clerk

This app uses **Clerk** exclusively for authentication. Do NOT implement custom auth, session management, or any other auth provider.

## Protecting Routes

All authenticated routes must be protected via Clerk's middleware. The middleware config lives in `src/middleware.ts`.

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
  matcher: ["/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)", "/(api|trpc)(.*)"],
};
```

## Sign In / Sign Up UI

Use Clerk's hosted components — never build custom sign-in/sign-up forms.

```tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return <SignIn />;
}
```

Route these pages at `src/app/sign-in/[[...sign-in]]/page.tsx` and `src/app/sign-up/[[...sign-up]]/page.tsx`.

## Getting the Current User

Always use the `getCurrentUserId` helper from `src/data/auth.ts` to resolve the authenticated user in server components. Never read user identity from query params, cookies directly, or client-supplied input.

```ts
// src/data/auth.ts
import { auth } from "@clerk/nextjs/server";

export async function getCurrentUserId(): Promise<string> {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  return userId;
}
```

## Displaying User Info in the UI

Use Clerk's `<UserButton />` for the account menu/avatar. Do NOT build a custom user menu.

```tsx
import { UserButton } from "@clerk/nextjs";

export function Header() {
  return (
    <header>
      <UserButton />
    </header>
  );
}
```

## Rules Summary

| Concern | Approach |
|---|---|
| Auth provider | Clerk only |
| Route protection | `clerkMiddleware` in `src/middleware.ts` |
| Sign-in / sign-up UI | Clerk hosted components (`<SignIn />`, `<SignUp />`) |
| Resolving current user | `getCurrentUserId()` from `src/data/auth.ts` |
| User avatar / menu | `<UserButton />` from `@clerk/nextjs` |
| Custom auth logic | Not permitted |
