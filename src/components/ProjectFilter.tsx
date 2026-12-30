import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  categories: string[];
  /** Cards rendered by Astro, each wrapped in an element with `data-category`. */
  children?: ReactNode;
}

const ALL = 'All';

export default function ProjectFilter({ categories, children }: Props) {
  const [active, setActive] = useState(ALL);
  const list = useRef<HTMLDivElement>(null);

  // Astro passes the cards as static HTML, so they are filtered in the DOM.
  useEffect(() => {
    list.current?.querySelectorAll<HTMLElement>('[data-category]').forEach((card) => {
      card.hidden = active !== ALL && card.dataset.category !== active;
    });
  }, [active]);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
        {[ALL, ...categories].map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`btn ${active === category ? 'btn-primary' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>
      <div ref={list} className="mt-8">
        {children}
      </div>
    </>
  );
}
