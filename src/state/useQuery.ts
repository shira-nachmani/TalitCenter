import { useEffect, useState } from 'react';

interface Settled<T> {
  load: () => Promise<T>;
  data?: T;
  failed: boolean;
}

export interface Query<T> {
  /** תוצאת הבקשה הנוכחית. */
  data: T | undefined;
  /** התוצאה האחרונה שהתקבלה, גם אם בקשה חדשה כבר בדרך. */
  latest: T | undefined;
  failed: boolean;
}

/** יש להעביר פונקציה יציבה (useCallback). תשובה של בקשה ישנה אינה נקלטת. */
export function useQuery<T>(load: () => Promise<T>): Query<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setSettled({ load, data, failed: false }),
      () => active && setSettled({ load, failed: true }),
    );
    return () => {
      active = false;
    };
  }, [load]);

  const current = settled?.load === load ? settled : null;
  return { data: current?.data, latest: settled?.data, failed: current?.failed ?? false };
}
