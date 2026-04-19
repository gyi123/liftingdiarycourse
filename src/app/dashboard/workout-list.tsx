"use client";

import { useState } from "react";
import { format, isSameDay } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Workout = {
  id: number;
  name: string;
  startedAt: Date | null;
  completedAt: Date | null;
};

export function WorkoutList({ workouts }: { workouts: Workout[] }) {
  const [date, setDate] = useState<Date>(new Date());

  const filtered = workouts.filter(
    (w) => w.startedAt && isSameDay(w.startedAt, date)
  );

  return (
    <div className="flex gap-8 items-start">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold">Select a date</h2>
        <Calendar
        mode="single"
        selected={date}
        onSelect={(d) => d && setDate(d)}
        />
      </div>

      <div className="flex-1 space-y-3">
        <h2 className="text-lg font-semibold">
          Workouts for {format(date, "do MMM yyyy")}
        </h2>

        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No workouts logged for this date.
          </p>
        ) : (
          filtered.map((workout) => (
            <Card key={workout.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{workout.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {workout.startedAt && format(workout.startedAt, "do MMM yyyy")}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
