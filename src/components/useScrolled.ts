import { useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}

/** האם הדף נגלל מעבר לראשו. */
export function useScrolled(): boolean {
  return useSyncExternalStore(subscribe, () => window.scrollY > 40);
}
