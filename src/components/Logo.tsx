import { useState } from 'react';
import { LOGO } from '../config';

/** בתוך קישור עם שם משלו יש להעביר alt ריק. */
export function Logo({ alt = 'טלית סנטר' }: { alt?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="logo-text">טלית סנטר</span>;
  return <img className="logo" src={LOGO.src} width={LOGO.width} height={LOGO.height} alt={alt} onError={() => setFailed(true)} />;
}
