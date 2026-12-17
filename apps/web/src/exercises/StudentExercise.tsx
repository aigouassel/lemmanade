import type { Exercise } from '@terramath/sdk';
import { Button, Card, Dialog, Page, SectionTitle } from '@terramath/ui';
import { BookOpen, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import {
  ExerciseHeader,
  ExerciseReadings,
  ExerciseSolution,
  ExerciseStatement,
} from './ExerciseParts.tsx';
import styles from './StudentExercise.module.css';
import { Tutoring } from './Tutoring.tsx';
import { TutoringEntry } from './TutoringEntry.tsx';

/** In the address, the conversation with Claude is open: `?claude=open`. */
const CONVERSATION_PARAM = 'claude';
const CONVERSATION_OPEN = 'open';

/**
 * The page of an exercise for a signed-in student. By default, the exercise and its solution, with
 * the way to Claude under it; with `?claude=open` in the address, the conversation with Claude in a
 * column beside the exercise, its solution unfolded; on a narrow screen, alone on the page, the
 * exercise a button away ("Revoir l'exercice"). The mode lives in the address: a reload
 * keeps it, and the browser's back button closes it.
 */
export function StudentExercise({ exercise }: { exercise: Exercise }) {
  const [params, setParams] = useSearchParams();
  const conversing = params.get(CONVERSATION_PARAM) === CONVERSATION_OPEN;
  // Kept across both modes; opening the conversation unfolds it, to keep an eye on it while talking.
  const [solutionExpanded, setSolutionExpanded] = useState(conversing);
  // On a narrow screen the conversation takes the whole page: the exercise comes back over it.
  const [reviewing, setReviewing] = useState(false);

  // Opened by the button (not by a reload, nor the back button): once the page has taken its two
  // columns, bring their top into view, the statement level with the conversation.
  const openedByButton = useRef(false);
  const columns = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!conversing || !openedByButton.current) return;
    openedByButton.current = false;
    columns.current?.scrollIntoView({ block: 'start' });
  }, [conversing]);

  const setConversing = (open: boolean) =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (open) next.set(CONVERSATION_PARAM, CONVERSATION_OPEN);
      else next.delete(CONVERSATION_PARAM);
      return next;
    });

  if (!conversing) {
    return (
      <Page>
        <ExerciseHeader exercise={exercise} />
        <ExerciseStatement exercise={exercise} />
        <ExerciseSolution
          exercise={exercise}
          expanded={solutionExpanded}
          onExpandedChange={setSolutionExpanded}
        >
          <TutoringEntry
            questionId={exercise.id}
            onOpen={() => {
              setSolutionExpanded(true);
              openedByButton.current = true;
              setConversing(true);
            }}
          />
        </ExerciseSolution>
        <ExerciseReadings exercise={exercise} />
      </Page>
    );
  }

  return (
    <Page width="wider">
      <div className={styles.besideOnly}>
        <ExerciseHeader exercise={exercise} />
      </div>
      <div ref={columns} className={styles.layout}>
        <div className={`${styles.exercise} ${styles.besideOnly}`}>
          <ExerciseStatement exercise={exercise} />
          <ExerciseSolution
            exercise={exercise}
            expanded={solutionExpanded}
            onExpandedChange={setSolutionExpanded}
          />
          <ExerciseReadings exercise={exercise} />
        </div>
        <Card
          as="section"
          className={styles.panel}
          aria-labelledby="tutoring-title"
        >
          <header className={styles.panelHeader}>
            <div className={styles.panelTitle}>
              <SectionTitle id="tutoring-title">Travailler avec Claude</SectionTitle>
              <div className={styles.panelActions}>
                <div className={styles.narrowOnly}>
                  <Button
                    variant="invisible"
                    size="sm"
                    leadingIcon={
                      <BookOpen size={18} strokeWidth={1.75} aria-hidden="true" />
                    }
                    onClick={() => setReviewing(true)}
                  >
                    Revoir l'exercice
                  </Button>
                </div>
                <Button
                  variant="invisible"
                  size="sm"
                  leadingIcon={<X size={18} strokeWidth={1.75} aria-hidden="true" />}
                  onClick={() => setConversing(false)}
                >
                  Fermer
                </Button>
              </div>
            </div>
            <p className={styles.panelNote}>
              Claude te guide par des questions et des indices, sans te donner la
              réponse.
            </p>
          </header>
          <Tutoring questionId={exercise.id} />
        </Card>
      </div>
      <Dialog
        open={reviewing}
        onClose={() => setReviewing(false)}
        title="L'exercice"
        width="wide"
        draggable={false}
      >
        <div className={styles.review}>
          <ExerciseStatement exercise={exercise} />
          <ExerciseSolution
            exercise={exercise}
            expanded={solutionExpanded}
            onExpandedChange={setSolutionExpanded}
          />
        </div>
      </Dialog>
    </Page>
  );
}
