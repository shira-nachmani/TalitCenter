import type { ReactNode } from 'react';
import { Link } from 'react-router';

export function Loading() {
  return <p className="status" role="status">טוען…</p>;
}

export function LoadError() {
  return <p className="status" role="alert">הטעינה נכשלה. יש לרענן את העמוד ולנסות שוב.</p>;
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <h1>{title}</h1>
      {children}
      <Link className="button" to="/#categories">לכל הקטגוריות</Link>
    </div>
  );
}
