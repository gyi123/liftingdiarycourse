import { notFound } from "next/navigation";
import { getCurrentUserId } from "@/data/auth";
import { getWorkoutById } from "@/data/workouts";
import { EditWorkoutForm } from "./edit-workout-form";

type Props = {
  params: Promise<{ workoutId: string }>;
};

export default async function EditWorkoutPage({ params }: Props) {
  const { workoutId } = await params;
  const id = Number(workoutId);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const userId = await getCurrentUserId();
  const workout = await getWorkoutById(id, userId);
  if (!workout) notFound();

  return (
    <div className="container mx-auto max-w-lg p-6 space-y-6">
      <h1 className="text-2xl font-bold">Edit Workout</h1>
      <EditWorkoutForm workout={workout} />
    </div>
  );
}
