import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Fades in `data-reveal` elements on scroll. Anything already on screen is left alone so it never flashes.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const targets = gsap.utils
    .toArray<HTMLElement>('[data-reveal]')
    .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
  if (!targets.length) return;

  gsap.set(targets, { opacity: 0, y: 28 });
  ScrollTrigger.batch(targets, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08, clearProps: 'opacity,transform' }),
  });
});
