import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { DEMO_NOTICE } from '../config';
import { countItems } from '../domain/cart';
import type { Category } from '../domain/types';
import { useCart, useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';
import { Icon } from './Icon';
import { LegalLinks } from './LegalLinks';
import { Logo } from './Logo';

function CategoryLinks({ categories, onNavigate }: { categories: Category[]; onNavigate?: () => void }) {
  return categories.map((c) => (
    <NavLink key={c.id} to={`/category/${c.id}`} onClick={onNavigate}>{c.name}</NavLink>
  ));
}

function Header({ categories }: { categories: Category[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const count = countItems(useCart().lines);

  return (
    <header className="header">
      <p className="demo-notice" role="note">{DEMO_NOTICE}</p>
      <div className="container header-row">
        <button
          type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu"
          aria-label={menuOpen ? 'סגירת תפריט קטגוריות' : 'פתיחת תפריט קטגוריות'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <Link to="/" className="logo-link" aria-label="טלית סנטר, לדף הבית" onClick={() => setMenuOpen(false)}><Logo /></Link>
        <nav className="desktop-nav" aria-label="קטגוריות"><CategoryLinks categories={categories} /></nav>
        <Link to="/cart" className="cart-link" aria-label={`סל הקניות, פריטים בסל: ${count}`} onClick={() => setMenuOpen(false)}>
          <Icon name="bag" />
          <span className="cart-label">סל הקניות</span>
          {count > 0 && <span className="cart-count">{count}</span>}
        </Link>
      </div>
      <nav id="mobile-menu" className="mobile-nav container" aria-label="קטגוריות, תפריט נייד" hidden={!menuOpen}>
        <CategoryLinks categories={categories} onNavigate={() => setMenuOpen(false)} />
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p>תשמישי קדושה וספרי עור</p>
        </div>
        <div>
          <h2>פרטי התקשרות</h2>
          <p>כתובת, טלפון, דוא"ל ושעות פעילות: יושלם בהמשך</p>
        </div>
        <div>
          <h2>מידע ושירות</h2>
          <LegalLinks />
        </div>
      </div>
      <p className="container footer-note">{DEMO_NOTICE}. המוצרים, המחירים והתמונות הם לדוגמה בלבד.</p>
    </footer>
  );
}

/** מעבר עמוד: חזרה לראש העמוד והעברת המיקוד לתוכן, גם לקוראי מסך. */
function useRouteFocus() {
  const main = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (previous.current !== pathname) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname, hash]);

  return main;
}

export function Layout() {
  const api = useShopApi();
  const { data: categories = [] } = useQuery(useCallback(() => api.getCategories(), [api]));
  const main = useRouteFocus();

  return (
    <>
      <a className="skip-link" href="#main">דילוג לתוכן</a>
      <Header categories={categories} />
      <main id="main" ref={main} tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  );
}
