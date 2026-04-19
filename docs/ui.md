# UI Coding Standards

## Component Library

**Only shadcn/ui components may be used for UI in this project.**

- Do NOT create custom components under any circumstances.
- Do NOT use raw HTML elements styled with Tailwind in place of a shadcn/ui equivalent.
- If a shadcn/ui component exists for the use case, it must be used.
- Install new shadcn/ui components via: `npx shadcn@latest add <component>`

## Date Formatting

All date formatting must use **date-fns**.

Dates must be displayed in the following format: `do MMM yyyy`

| Example output |
|----------------|
| 1st Sep 2025   |
| 2nd Aug 2025   |
| 3rd Jan 2026   |
| 4th Jun 2024   |

```ts
import { format } from "date-fns";

format(date, "do MMM yyyy"); // e.g. "1st Sep 2025"
```
