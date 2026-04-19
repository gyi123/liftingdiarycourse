# Data Fetching

## Rule: Server Components Only

ALL data fetching must be done exclusively via **React Server Components**.

**Never** fetch data via:
- Route handlers (`app/api/`)
- Client components (`"use client"`)
- `useEffect` + `fetch`
- Any other mechanism

Server components fetch data directly by calling helper functions from the `/data` directory, then pass the result down as props to any client components that need it.

## Rule: All Database Queries via `/data` Helpers

Database queries must **only** be written inside helper functions in the `/data` directory. These functions use **Drizzle ORM** exclusively — never raw SQL.

```
src/
  data/
    workouts.ts   # e.g. getWorkouts(), getWorkoutById()
    exercises.ts  # e.g. getExercises()
```

A helper function looks like:

```ts
// src/data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getWorkouts(userId: string) {
  return db.select().from(workouts).where(eq(workouts.userId, userId));
}
```

## Rule: Users Can Only Access Their Own Data

Every `/data` helper that queries user-owned records **must** filter by the authenticated user's ID. Never return data without scoping it to the current user.

```ts
// CORRECT — always filter by userId
export async function getWorkouts(userId: string) {
  return db.select().from(workouts).where(eq(workouts.userId, userId));
}

// WRONG — never return all rows unscoped
export async function getWorkouts() {
  return db.select().from(workouts); // ❌
}
```

The `userId` passed to each helper must come from the authenticated session, resolved in the server component before calling the helper — never from user-supplied input (query params, request body, etc.).

Use this helper to retrieve the current user's ID from the Clerk session:

```ts
// src/data/auth.ts
import { auth } from "@clerk/nextjs/server";

export async function getCurrentUserId(): Promise<string> {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  return userId;
}
```

Then call it at the top of any server component before fetching data:

```ts
// src/app/dashboard/page.tsx (Server Component)
import { getCurrentUserId } from "@/data/auth";
import { getWorkouts } from "@/data/workouts";

export default async function DashboardPage() {
  const userId = await getCurrentUserId();
  const workouts = await getWorkouts(userId);
  // ...
}
```

## Summary

| Concern | Location | Technology |
|---|---|---|
| Fetching data | Server components | Direct helper call |
| Database queries | `src/data/*.ts` | Drizzle ORM |
| Auth scoping | Every query | `where(eq(...userId, userId))` |
| Route handlers | — | Not used for data fetching |
| Client-side fetching | — | Not used |
