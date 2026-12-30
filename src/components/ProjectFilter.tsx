import { motion, MotionConfig, stagger, useAnimate, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  categories: string[];
  /** Cards rendered by Astro, each wrapped in an element with `data-category`. */
  children?: ReactNode;
}

const ALL = 'All';

export default function ProjectFilter({ categories, children }: Props) {
  const [active, setActive] = useState(ALL);
  const [list, animate] = useAnimate<HTMLDivElement>();
  const reduceMotion = useReducedMotion();
  const shown = useRef(ALL);

  // Astro passes the cards as static HTML, so they are filtered in the DOM.
  useEffect(() => {
    const cards = [...list.current.querySelectorAll<HTMLElement>('[data-category]')];
    cards.forEach((card) => {
      card.hidden = active !== ALL && card.dataset.category !== active;
    });

    // Animate only when the filter changes, not on page load.
    if (shown.current === active) return;
    shown.current = active;
    if (reduceMotion) return;
    animate(
      cards.filter((card) => !card.hidden),
      { opacity: [0, 1], y: [16, 0] },
      { duration: 0.35, ease: 'easeOut', delay: stagger(0.05) },
    );
  }, [active, animate, list, reduceMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
        {[ALL, ...categories].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`btn relative isolate ${active === category ? 'text-on-accent' : ''}`}
          >
            {active === category && (
              <motion.span
                layoutId="active-filter"
                className="absolute -inset-px -z-10 bg-accent"
                style={{ borderRadius: 10 }}
                transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
              />
            )}
            {category}
          </button>
        ))}
      </div>
      <div ref={list} className="mt-8">
        {children}
      </div>
    </MotionConfig>
  );
}
