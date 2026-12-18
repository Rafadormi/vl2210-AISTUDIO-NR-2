import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let isScrollTriggerConfigured = false;

function ensureMobileFriendlyScrollTriggerConfig() {
  if (isScrollTriggerConfigured || typeof window === 'undefined') return;
  ScrollTrigger.config({
    ignoreMobileResize: true,
    limitCallbacks: true,
  });
  isScrollTriggerConfigured = true;
}

/**
 * Configura transições GSAP ScrollTrigger otimizadas para dispositivos móveis e desktop
 * nas páginas de serviços/especialidades:
 * - Ignora redimensionamentos da barra de endereço mobile (sem saltos/jank)
 * - Respeita prefers-reduced-motion
 * - Usa propriedades compositor-only (transform + opacity) com fastScrollEnd e once: true
 */
export function useServiceScrollTrigger(
  containerRef: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === 'undefined') return;

    ensureMobileFriendlyScrollTriggerConfig();

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isMobile, reduceMotion } = context.conditions ?? {};
        if (reduceMotion) return;

        const sections = gsap.utils.toArray<HTMLElement>('[data-st-section]', root);
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            {
              autoAlpha: 0,
              y: isMobile ? 16 : 26,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.45 : 0.6,
              ease: isMobile ? 'power2.out' : 'power3.out',
              force3D: true,
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: section,
                start: isMobile ? 'top 93%' : 'top 86%',
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        });

        const cardGroups = gsap.utils.toArray<HTMLElement>('[data-st-group]', root);
        cardGroups.forEach((group) => {
          const cards = gsap.utils.toArray<HTMLElement>('[data-st-card]', group);
          if (cards.length === 0) return;

          gsap.fromTo(
            cards,
            {
              autoAlpha: 0,
              y: isMobile ? 14 : 22,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: isMobile ? 0.4 : 0.52,
              stagger: isMobile ? 0.045 : 0.07,
              ease: isMobile ? 'power2.out' : 'power3.out',
              force3D: true,
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: group,
                start: isMobile ? 'top 94%' : 'top 88%',
                once: true,
                fastScrollEnd: true,
              },
            }
          );
        });
      },
      root
    );

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
