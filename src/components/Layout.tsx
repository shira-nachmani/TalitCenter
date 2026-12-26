import { useCallback, useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { DEMO_NOTICE } from '../config';
import { countItems } from '../domain/cart';
import type { Category } from '../domain/types';
import { useCart, useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';
import { Icon } from './Icon';
import { Logo } from './Logo';

function CategoryMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  function onBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) close();
  }
  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== 'Escape' || !open) return;
    close();
    button.current?.focus();
  }

  return (
    <div className="category-menu" onBlur={onBlur} onKeyDown={onKeyDown}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="category-menu" onClick={() => setOpen(!open)}>
        קטגוריות <Icon name="down" />
      </button>
      <ul id="category-menu" hidden={!open}>
        {categories.map((c) => (
          <li key={c.id}><NavLink to={`/category/${c.id}`} onClick={close}>{c.name}</NavLink></li>
        ))}
      </ul>
    </div>
  );
}

function Header({ categories }: { categories: Category[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const count = countItems(useCart().lines);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header" onKeyDown={(e) => { if (e.key === 'Escape') closeMenu(); }}>
      <p className="demo-notice" role="note">{DEMO_NOTICE}</p>
      <div className="container header-row">
        <Link to="/" className="logo-link" aria-label="טלית סנטר, לדף הבית" onClick={closeMenu}><Logo alt="" /></Link>
        <nav className="desktop-nav" aria-label="ניווט ראשי">
          <NavLink to="/" end>דף הבית</NavLink>
          <CategoryMenu categories={categories} />
          <Link to="/#about">אודות</Link>
          <Link to="/#contact">יצירת קשר</Link>
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`סל קניות, פריטים בסל: ${count}`} onClick={closeMenu}>
          <Icon name="bag" />
          <span className="cart-label">סל קניות</span>
          {count > 0 && <span key={count} className="cart-count">{count}</span>}
        </Link>
        <button
          type="button" className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-menu"
          aria-label={menuOpen ? 'סגירת התפריט' : 'פתיחת התפריט'} onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
      <nav id="mobile-menu" className="mobile-nav" aria-label="ניווט ראשי, נייד" hidden={!menuOpen}>
        <div className="container">
          <NavLink to="/" end onClick={closeMenu}>דף הבית</NavLink>
          <Link to="/#about" onClick={closeMenu}>אודות</Link>
          <Link to="/#contact" onClick={closeMenu}>יצירת קשר</Link>
          <p>קטגוריות</p>
          <div className="mobile-categories">
            {categories.map((c) => <NavLink key={c.id} to={`/category/${c.id}`} onClick={closeMenu}>{c.name}</NavLink>)}
          </div>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Logo alt="" />
      <p className="footer-name">טלית סנטר</p>
      <p className="footer-tagline">תשמישי קדושה וספרי עור</p>
    </footer>
  );
}

/** מעבר עמוד: חזרה לראש העמוד והעברת המיקוד לתוכן, גם לקוראי מסך. */
function useRouteFocus() {
  const main = useRef<HTMLElement>(null);
  const { pathname, hash, key } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (previous.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      main.current?.focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname, hash, key]);

  return main;
}

export function Layout() {
  const api = useShopApi();
  const { data: categories = [] } = useQuery(useCallback(() => api.getCategories(), [api]));
  const main = useRouteFocus();
  const { pathname } = useLocation();

  return (
    <>
      <a className="skip-link" href="#main">דילוג לתוכן</a>
      <Header categories={categories} />
      <main id="main" ref={main} tabIndex={-1}>
        <div key={pathname} className="page"><Outlet /></div>
      </main>
      <Footer />
    </>
  );
}
