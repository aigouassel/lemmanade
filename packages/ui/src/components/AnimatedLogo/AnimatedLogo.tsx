import { type CSSProperties, useId } from "react";
import styles from "./AnimatedLogo.module.css";

/*
 * The holed lemon building itself, for the landing page's hero ("ruler, compass, torus, then
 * Riemann"). One 12 s cycle, looped:
 *   1. construction: the axis, two circles of radius ρ drawn with the compass, the two arcs;
 *   2. the hole, then its inner wall;
 *   3. twenty Riemann rectangles grow to fill the ring, then melt into the flat fill;
 *   4. the tips and a highlight; the construction lines fade, the logo stays.
 * Same geometry as LemonMark, in a box of 120 units (room for the axis and the letters).
 * The lemon is the intersection of two circles of radius R whose centres sit D above and
 * below the axis. Colours and timing live in the CSS Module.
 */
const R = 42.09;
const D = 13.09;

const TIPS = "M 38.2 -3.8 Q 46.8 0 38.2 3.8 Z M -38.2 -3.8 Q -46.8 0 -38.2 3.8 Z";
const OUTER = "M -40 0 A 42.09 42.09 0 0 1 40 0 A 42.09 42.09 0 0 1 -40 0 Z";
const HOLE = "M -16.5 0 A 22.51 22.51 0 0 1 16.5 0 A 22.51 22.51 0 0 1 -16.5 0 Z";
const WALL = "M -20 -10 H 20 V 10 H -20 Z M -16.83 4.2 A 23.27 23.27 0 0 1 16.83 4.2 A 23.27 23.27 0 0 1 -16.83 4.2 Z";
const ARC_TOP = "M -40 0 A 42.09 42.09 0 0 1 40 0";
const ARC_BOTTOM = "M 40 0 A 42.09 42.09 0 0 1 -40 0";
const SHINE = "M -26 -13.5 Q -12 -22.5 6 -21.5";

/* The Riemann sum: 20 rectangles of step 4 across [-40, 40], each as tall as the lemon at its
   centre, √(R² − x²) − D on each side of the axis. Clipped to the ring, so the hole stays open. */
const BAR_COUNT = 20;
const BAR_WIDTH = 3.3;
const BARS = Array.from({ length: BAR_COUNT }, (_, index) => {
  const centre = -38 + 4 * index;
  const half = Math.sqrt(R * R - centre * centre) - D;
  return { index, x: centre - BAR_WIDTH / 2, y: -half, height: 2 * half };
});

export type AnimatedLogoProps = {
  /** Side of the square, in px. */
  size?: number;
  /** Decorative by default (hidden from assistive technology); give a label to make it an image. */
  label?: string;
};

/**
 * The animated logo of the landing page. Loops; with `prefers-reduced-motion`, shows the
 * finished logo without moving.
 */
export function AnimatedLogo({ size = 300, label }: AnimatedLogoProps) {
  const id = useId().replace(/[^\w-]/g, "");
  const ringId = `animated-logo-ring-${id}`;
  const holeId = `animated-logo-hole-${id}`;
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  return (
    <svg width={size} height={size} viewBox="-60 -60 120 120" className={styles.logo} {...a11y}>
      <defs>
        <clipPath id={ringId}>
          <path d={`${OUTER} ${HOLE}`} clipRule="evenodd" />
        </clipPath>
        <clipPath id={holeId}>
          <path d={HOLE} />
        </clipPath>
      </defs>
      <g transform="rotate(-28)">
        <g className={styles.construction}>
          <line x1={-58} y1={0} x2={58} y2={0} className={styles.axis} />
          <circle cx={0} cy={D} r={R} pathLength={100} className={styles.circle} />
          <circle cx={0} cy={-D} r={R} pathLength={100} className={`${styles.circle} ${styles.second}`} />
          <line x1={0} y1={D} x2={40} y2={0} className={styles.radius} />
          {[
            [0, D],
            [0, -D],
            [-40, 0],
            [40, 0],
          ].map(([cx, cy]) => (
            <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={0.9} className={styles.point} />
          ))}
          <text x={22} y={11.2} className={styles.letter}>
            ρ
          </text>
          <text x={2} y={11.09} className={styles.letter}>
            O
          </text>
          <text x={-44} y={-3} className={styles.letter}>
            A
          </text>
          <text x={41} y={-3} className={styles.letter}>
            B
          </text>
        </g>

        <path d={TIPS} className={styles.tips} />
        <path d={`${OUTER} ${HOLE}`} fillRule="evenodd" className={styles.fill} />
        <g clipPath={`url(#${ringId})`}>
          {BARS.map(({ index, x, y, height }) => (
            <rect
              key={index}
              x={x}
              y={y}
              width={BAR_WIDTH}
              height={height}
              className={styles.bar}
              style={{ "--bar-index": index } as CSSProperties}
            />
          ))}
        </g>
        <path d={ARC_TOP} pathLength={100} className={`${styles.line} ${styles.arcTop}`} />
        <path d={ARC_BOTTOM} pathLength={100} className={`${styles.line} ${styles.arcBottom}`} />
        <path d={WALL} fillRule="evenodd" clipPath={`url(#${holeId})`} className={styles.wall} />
        <path d={HOLE} pathLength={100} className={`${styles.line} ${styles.hole}`} />
        <path d={SHINE} className={styles.shine} />
      </g>
    </svg>
  );
}
