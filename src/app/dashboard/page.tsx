import { getCurrentUserId } from "@/data/auth";
import { getWorkouts } from "@/data/workouts";
import { WorkoutList } from "./workout-list";

export default async function DashboardPage() {
  const userId = await getCurrentUserId();
  const workouts = await getWorkouts(userId);

  return (
    <div className="container mx-auto max-w-5xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <WorkoutList workouts={workouts} />
    </div>
  );
}
