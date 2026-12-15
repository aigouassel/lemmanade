import type { ReactNode } from 'react';
import { useLinkComponent } from '../../provider/LinkProvider.tsx';
import { cx } from '../../utils/cx.ts';
import { Eyebrow } from '../Eyebrow/Eyebrow.tsx';
import type { TagTone } from '../Tag/Tag.tsx';
import styles from './IndexCard.module.css';

export type IndexCardProps = {
  /** Where the card leads: the whole card is the link. */
  href: string;
  /** The entry's name: the link's text. */
  title: string;
  /** Heading level in the page outline: `h2` under the page's title (default). */
  headingLevel?: 2 | 3;
  /** The colour of the rule at the card's edge (a domain mapped to a tone by the app). */
  tone?: TagTone;
  /** Above the title, in small capitals: "33 notions". */
  eyebrow?: ReactNode;
  /**
   * What sets this entry apart (a Tag, a small symbol), pinned to the card's top corner: it takes
   * no room, so an entry with a mark lines up with one without. Keep it small: it sits over the
   * card and over its link, so a click on the mark does not follow the link.
   */
  mark?: ReactNode;
};

/**
 * One entry of an index, in an IndexGrid: a small label, then a name that leads somewhere. The
 * whole card is the link, so nothing inside it is one.
 */
export function IndexCard({
  href,
  title,
  headingLevel = 2,
  tone = 'neutral',
  eyebrow,
  mark,
}: IndexCardProps) {
  const Link = useLinkComponent();
  const Heading = `h${headingLevel}` as const;
  return (
    <li className={cx(styles.card, styles[tone])}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      {mark && <span className={styles.mark}>{mark}</span>}
      <Heading className={styles.title}>
        <Link href={href} className={styles.link}>
          {title}
        </Link>
      </Heading>
    </li>
  );
}

export type IndexGridProps = {
  /** IndexCard, one per entry. */
  children: ReactNode;
  /** Names the list for screen readers when no heading does. */
  label?: string;
  className?: string;
};

/** The entries of an index, side by side: one per row on a phone, two from 560 px, three from 900 px. */
export function IndexGrid({ children, label, className }: IndexGridProps) {
  return (
    <ul className={cx(styles.grid, className)} aria-label={label}>
      {children}
    </ul>
  );
}
