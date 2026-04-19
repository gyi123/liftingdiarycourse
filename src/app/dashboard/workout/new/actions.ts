"use server";

import { z } from "zod";
import { getCurrentUserId } from "@/data/auth";
import { createWorkout } from "@/data/workouts";

const schema = z.object({
  name: z.string().min(1),
  startedAt: z.date(),
});

export async function createWorkoutAction(name: string, startedAt: Date) {
  const parsed = schema.safeParse({ name, startedAt });
  if (!parsed.success) throw new Error("Invalid input");

  const userId = await getCurrentUserId();
  await createWorkout(userId, parsed.data.name, parsed.data.startedAt);
}
