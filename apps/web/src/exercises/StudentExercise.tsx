import type { Exercise } from "@terramath/sdk";
import { Page, Section } from "@terramath/ui";
import { ExerciseHeader, ExerciseReadings, ExerciseSolution, ExerciseStatement } from "./ExerciseParts.tsx";
import { Tutoring } from "./Tutoring.tsx";

/** The page of an exercise for a signed-in student: the exercise, its solution, and working on it with Claude. */
export function StudentExercise({ exercise }: { exercise: Exercise }) {
  return (
    <Page>
      <ExerciseHeader exercise={exercise} />
      <ExerciseStatement exercise={exercise} />
      <ExerciseSolution exercise={exercise} />
      <Section variant="default" title="Travailler avec Claude">
        <Tutoring questionId={exercise.id} />
      </Section>
      <ExerciseReadings exercise={exercise} />
    </Page>
  );
}
