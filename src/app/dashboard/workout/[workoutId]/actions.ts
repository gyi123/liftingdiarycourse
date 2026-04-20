"use server";

import { z } from "zod";
import { getCurrentUserId } from "@/data/auth";
import { updateWorkout } from "@/data/workouts";

const schema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  startedAt: z.date(),
});

export async function updateWorkoutAction(id: number, name: string, startedAt: Date) {
  const parsed = schema.safeParse({ id, name, startedAt });
  if (!parsed.success) throw new Error("Invalid input");

  const userId = await getCurrentUserId();
  await updateWorkout(parsed.data.id, userId, parsed.data.name, parsed.data.startedAt);
}
