import type { Exercise } from '@terramath/sdk';
import { Page, Section } from '@terramath/ui';
import { useSearchParams } from 'react-router';
import {
  ExerciseHeader,
  ExerciseReadings,
  ExerciseSolution,
  ExerciseStatement,
} from './ExerciseParts.tsx';
import { Tutoring } from './Tutoring.tsx';
import { TutoringEntry } from './TutoringEntry.tsx';

/** In the address, the conversation with Claude is open: `?claude`. */
const CONVERSATION_PARAM = 'claude';

/**
 * The page of an exercise for a signed-in student. By default, the exercise and its solution, with
 * the way to Claude under it; with `?claude` in the address, the conversation with Claude. The
 * mode lives in the address: a reload keeps it, and the browser's back button closes it.
 */
export function StudentExercise({ exercise }: { exercise: Exercise }) {
  const [params, setParams] = useSearchParams();
  const conversing = params.has(CONVERSATION_PARAM);

  const open = () =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      next.set(CONVERSATION_PARAM, '');
      return next;
    });

  return (
    <Page>
      <ExerciseHeader exercise={exercise} />
      <ExerciseStatement exercise={exercise} />
      <ExerciseSolution exercise={exercise}>
        {!conversing && (
          <TutoringEntry questionId={exercise.id} onOpen={open} />
        )}
      </ExerciseSolution>
      {conversing && (
        <Section variant="default" title="Travailler avec Claude">
          <Tutoring questionId={exercise.id} />
        </Section>
      )}
      <ExerciseReadings exercise={exercise} />
    </Page>
  );
}
