'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { projects, projectTones, workIntro } from '@/content/projects';
import { SectionTitle } from '@/components/ui';
import { useCarousel } from '@/hooks/useCarousel';
import { pad2, pickTone } from '@/lib/tone';
import { cn } from '@/lib/cn';
import { projectPath, projectSlugFromPath } from '@/lib/routes';
import { ProjectCard } from './ProjectCard';
import { ProjectOverlay } from './ProjectPage';
import styles from './Work.module.css';

export function Work() {
  // The open project lives in the URL (/work/<slug>), so each one is its own
  // page view in analytics, can be linked to directly, and closes with Back.
  const pathname = usePathname();
  const slug = projectSlugFromPath(pathname);
  const found = slug ? projects.findIndex((p) => p.slug === slug) : -1;
  const selected = found >= 0 ? found : null;
  // True when the project was opened from this page, so closing can just go Back.
  const openedHere = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const { index, atStart, atEnd, scrollToIndex, scrollByCards } = useCarousel(trackRef, projects.length);
  const [nudge, setNudge] = useState(false);

  // On touch screens, nudge the cards once when the carousel first comes into
  // view so it's obvious there is more to swipe through.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return;
    if (!window.matchMedia('(max-width: 899px) and (prefers-reduced-motion: no-preference)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          if (track.scrollLeft < 4) setNudge(true);
        }
      },
      { threshold: 0.6 },
    );
    io.observe(track);
    return () => io.disconnect();
  }, []);

  const open = (i: number) => {
    openedHere.current = true;
    window.history.pushState(null, '', projectPath(projects[i].slug));
  };
  // Switching project replaces the entry, so Back still returns to the site.
  const change = useCallback((i: number) => {
    window.history.replaceState(null, '', projectPath(projects[i].slug));
  }, []);
  const close = useCallback(() => {
    if (openedHere.current) {
      openedHere.current = false;
      window.history.back();
    } else {
      window.history.pushState(null, '', '/');
    }
  }, []);

  // Rendered next to the title on desktop and in the dots row on phones
  const arrows = (className: string) => (
    <div className={cn(styles.arrows, className)}>
      <button type="button" className={styles.prev} onClick={() => scrollByCards(-1)} disabled={atStart} aria-label="Previous project">
        ←
      </button>
      <button type="button" className={styles.next} onClick={() => scrollByCards(1)} disabled={atEnd} aria-label="Next project">
        →
      </button>
    </div>
  );

  return (
    <section id="work" className={styles.section}>
      <div className={cn('container', styles.head)}>
        <SectionTitle>{workIntro.title}</SectionTitle>
        {arrows(styles.headArrows)}
      </div>

      <div
        ref={trackRef}
        className={cn(styles.track, nudge && styles.nudge)}
        onAnimationEnd={() => setNudge(false)}
        onPointerDown={() => setNudge(false)}
      >
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            tone={pickTone(projectTones, i, project.tone)}
            selected={selected === i}
            onSelect={() => open(i)}
          />
        ))}
      </div>

      <div className={cn('container', styles.pager)}>
        <div className={styles.dots}>
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              className={cn(styles.dot, i === index && styles.dotOn)}
              onClick={() => scrollToIndex(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === index ? 'true' : undefined}
            />
          ))}
        </div>
        <span className={styles.count} aria-hidden>
          {pad2(index + 1)} / {pad2(projects.length)}
        </span>
        {arrows(styles.pagerArrows)}
      </div>

      <ProjectOverlay projects={projects} index={selected} onClose={close} onChange={change} />
    </section>
  );
}
