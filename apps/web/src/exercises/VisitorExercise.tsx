import type { Exercise } from "@terramath/sdk";
import { Card, Link, Page, Prose } from "@terramath/ui";
import { useLocation } from "react-router";
import { signInPath } from "../auth/returnPath.ts";
import { ExerciseHeader, ExerciseReadings, ExerciseSolution, ExerciseStatement } from "./ExerciseParts.tsx";
import styles from "./VisitorExercise.module.css";

/**
 * The page of an exercise for a visitor: the exercise and its solution, then, in place of working
 * with Claude, what an account brings and the way to sign in.
 */
export function VisitorExercise({ exercise }: { exercise: Exercise }) {
  return (
    <Page>
      <ExerciseHeader exercise={exercise} />
      <ExerciseStatement exercise={exercise} />
      <ExerciseSolution exercise={exercise} />
      <div className={styles.invitation}>
        <TutoringInvitation />
      </div>
      <ExerciseReadings exercise={exercise} />
    </Page>
  );
}

/** What working with Claude brings, with the way to sign in at the end of the sentence. */
function TutoringInvitation() {
  const { pathname, search } = useLocation();
  return (
    <Card>
      <Prose>
        <p>
          Avec un compte et ta clé API Anthropic, Claude t'accompagne sur cet exercice : il te guide par des questions et des indices, sans
          te donner la réponse. <Link href={signInPath(pathname + search)}>Se connecter</Link>
        </p>
      </Prose>
    </Card>
  );
}
