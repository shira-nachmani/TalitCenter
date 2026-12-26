import { useEffect, useState } from 'react';

/**
 * מזהה האזור שהגולש נמצא בו בדף הבית: האחרון שראשו עבר את קו 40% מגובה החלון.
 * אזור שאין לו פריט בסרגל מוחזר גם הוא, ולכן אף פריט אינו מסומן. בעמוד אחר אין אזור.
 */
export function useActiveSection(pathname: string): string | undefined {
  const [section, setSection] = useState<string>();
  const isHome = pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const sections = [...document.querySelectorAll<HTMLElement>('main section')];
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const line = atEnd ? Infinity : window.innerHeight * 0.4;
      setSection(sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1)?.id);
    };
    const schedule = () => { frame ||= requestAnimationFrame(measure); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [isHome]);

  return isHome ? section : undefined;
}
