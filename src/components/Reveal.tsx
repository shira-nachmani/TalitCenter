import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

interface Props {
  as?: 'div' | 'li' | 'section';
  /** מיקום בקבוצה, לכניסה מדורגת. */
  index?: number;
  className?: string;
  children: ReactNode;
}

/** כניסה חד-פעמית בעת גלילה. כשהתנועה מופחתת, ה-CSS מציג את התוכן מיד. */
export function Reveal({ as: Tag = 'div', index = 0, className = '', children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const show = () => element.classList.add('is-visible');
    if (!('IntersectionObserver' in window)) return show();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      show();
      observer.disconnect();
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={`reveal ${className}`} style={{ '--i': index } as CSSProperties}>
      {children}
    </Tag>
  );
}
