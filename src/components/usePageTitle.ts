import { useEffect } from 'react';

export function usePageTitle(title: string | undefined) {
  useEffect(() => {
    if (title) document.title = `${title} | טלית סנטר (אתר הדגמה)`;
  }, [title]);
}
