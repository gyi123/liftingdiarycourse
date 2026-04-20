# Server Components

## Rule: `params` and `searchParams` Must Be Awaited

This project uses **Next.js 15**, where `params` and `searchParams` are **Promises**. They must always be awaited before accessing any property.

```tsx
// CORRECT — await params before use
type Props = {
  params: Promise<{ workoutId: string }>;
};

export default async function EditWorkoutPage({ params }: Props) {
  const { workoutId } = await params;
  // ...
}

// WRONG — destructuring directly in the function signature
export default async function EditWorkoutPage({ params: { workoutId } }: ...) { // ❌
  // ...
}

// WRONG — accessing without awaiting
export default async function EditWorkoutPage({ params }: Props) {
  const id = params.workoutId; // ❌ params is a Promise
}
```

This applies to both **page** and **layout** server components, and to both `params` and `searchParams`.

```tsx
// searchParams — same rule applies
type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  // ...
}
```

## Rule: Server Components Must Be `async`

All server components that fetch data or await params must be declared `async`.

```tsx
// CORRECT
export default async function WorkoutPage({ params }: Props) { ... }

// WRONG — cannot await inside a non-async component
export default function WorkoutPage({ params }: Props) { ... } // ❌
```

## Summary

| Concern | Rule |
|---|---|
| `params` type | `Promise<{ ... }>` |
| `searchParams` type | `Promise<{ ... }>` |
| Accessing params | Always `await` first |
| Server components with data | Always `async` |
