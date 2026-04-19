# Data Mutations

## Rule: All Database Mutations via `/data` Helpers

Database mutations must **only** be written inside helper functions in the `/data` directory. These functions use **Drizzle ORM** exclusively — never raw SQL.

```ts
// src/data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";

export async function createWorkout(userId: string, name: string, date: Date) {
  return db.insert(workouts).values({ userId, name, date });
}

export async function deleteWorkout(id: string) {
  return db.delete(workouts).where(eq(workouts.id, id));
}
```

## Rule: All Mutations Must Go Through Server Actions

All data mutations must be triggered via **Next.js Server Actions**. Never mutate data from:

- Client components directly calling `/data` helpers
- Route handlers (`app/api/`)
- `fetch` calls to external endpoints

## Rule: Server Actions Live in Colocated `actions.ts` Files

Server actions must be defined in an `actions.ts` file colocated with the route that uses them — not in a shared global file.

```
src/app/
  dashboard/
    page.tsx
    actions.ts   ✅ colocated server actions for this route
  workouts/
    new/
      page.tsx
      actions.ts ✅ colocated server actions for this route
```

Every `actions.ts` file must begin with the `"use server"` directive.

```ts
"use server";

// server actions for this route
```

## Rule: Action Parameters Must Be Typed — Never `FormData`

Server action parameters must use explicit TypeScript types. Do NOT accept `FormData` as a parameter type.

```ts
// CORRECT — typed parameters
export async function createWorkout(name: string, date: Date) { ... }

// WRONG — FormData is not permitted
export async function createWorkout(formData: FormData) { ... } // ❌
```

## Rule: All Server Actions Must Validate Arguments with Zod

Every server action must validate its arguments using **Zod** before performing any work. Throw or return an error if validation fails.

```ts
"use server";

import { z } from "zod";
import { getCurrentUserId } from "@/data/auth";
import { createWorkout } from "@/data/workouts";

const createWorkoutSchema = z.object({
  name: z.string().min(1),
  date: z.date(),
});

export async function createWorkoutAction(name: string, date: Date) {
  const parsed = createWorkoutSchema.safeParse({ name, date });
  if (!parsed.success) throw new Error("Invalid input");

  const userId = await getCurrentUserId();
  await createWorkout(userId, parsed.data.name, parsed.data.date);
}
```

## Rule: Redirects Belong in the Client Component

Never call `redirect()` inside a server action. After the action resolves, trigger navigation with `router.push()` in the client component.

## Summary

| Concern | Location | Rule |
|---|---|---|
| Database mutation logic | `src/data/*.ts` | Drizzle ORM only, no raw SQL |
| Triggering mutations | Server actions | Never from client components or API routes |
| Server action files | `actions.ts` colocated with route | One per route, `"use server"` at top |
| Action parameter types | Explicit TypeScript types | Never `FormData` |
| Input validation | Zod, inside every action | Validate before any db call or auth check |
