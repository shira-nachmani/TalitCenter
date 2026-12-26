import { useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { imageCredits, photo } from '../data/images';
import { branches, PENDING, type Branch } from '../data/store';
import type { Category } from '../domain/types';
import { useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

/** קו כסוף עם מעוין, מתחת לכותרות. */
function Ornament() {
  return <span className="ornament" aria-hidden="true" />;
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">טלית סנטר</p>
          <h1><span>המרכז <em>הגדול</em></span> <span>לתשמישי <em>קדושה</em></span> <span>וספרי <em>עור</em></span></h1>
          <Ornament />
          <Link className="button light" to="/#categories">לכל הקטגוריות <Icon name="forward" /></Link>
        </div>
        <div className="hero-visual"><Logo alt="הלוגו של טלית סנטר" /></div>
      </div>
    </section>
  );
}

function Categories({ categories, failed }: { categories: Category[] | undefined; failed: boolean }) {
  return (
    <section id="categories" className="container home-section" aria-labelledby="categories-title">
      <Reveal className="section-head">
        <h2 id="categories-title">קטגוריות <em>החנות</em></h2>
        <Ornament />
      </Reveal>
      {failed && <LoadError />}
      {!categories && !failed && <Loading />}
      <ul className="category-grid">
        {categories?.map((c, i) => (
          <Reveal as="li" key={c.id} index={i % 4}>
            <Link className="tile lift" to={`/category/${c.id}`}>
              <Photo image={c.image} decorative />
              <span className="tile-label"><h3>{c.name}</h3><Icon name="forward" /></span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function BooksFeature() {
  return (
    <section className="feature" aria-labelledby="feature-title">
      <div className="feature-photo"><Photo image={photo('books-silver')} decorative /></div>
      <Reveal className="container feature-text">
        <h2 id="feature-title">ספרי <em>קודש</em></h2>
        <Ornament />
        <p><strong>מחזורים</strong>, <strong>סידורי עור</strong> וסידורי שמחונים.</p>
        <Link className="button light" to="/category/books">לספרי הקודש <Icon name="forward" /></Link>
      </Reveal>
    </section>
  );
}

function BranchCard({ branch }: { branch: Branch }) {
  return (
    <article className="branch-card">
      <h3>{branch.name}</h3>
      <p>{branch.address}</p>
      <p>טלפון: <a href={`tel:${branch.phone.replace(/\D/g, '')}`}><bdi dir="ltr">{branch.phone}</bdi></a></p>
    </article>
  );
}

function About() {
  return (
    <section id="about" className="container home-section" aria-label="אודות">
      <div className="about">
        <Reveal className="about-photo"><Photo image={photo('tallit-draped')} /></Reveal>
        <Reveal index={1} className="about-text">
          <h2>טלית סנטר – המרכז <em>לתשמישי קדושה</em></h2>
          <Ornament />
          <p className="lead">ברוכים הבאים לטלית סנטר, הבית <strong>לטליתות, לציציות, לכיפות ולתשמישי קדושה</strong>.</p>
          <p>אנו מאמינים שחפץ של מצווה ראוי ל<strong>בחירה מוקפדת</strong>, ולכן תמצאו אצלנו מגוון רחב <strong>לכל גיל, לכל סגנון ולכל מנהג</strong>.</p>
          <p>בין אם אתם מחפשים טלית לחתן, סט לבר מצווה, מתנה מכובדת או פריט לשימוש יומיומי, נשמח לעזור לכם למצוא את המתאים לכם, <strong>בסבלנות ובמאור פנים</strong>.</p>
          <p><strong>שלושת הסניפים שלנו</strong> בבני ברק ובירושלים עומדים לרשותכם, ונשמח לראותכם.</p>
        </Reveal>
      </div>
      <ul className="branch-grid">
        {branches.map((b, i) => <Reveal as="li" key={b.id} index={i}><BranchCard branch={b} /></Reveal>)}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="section-head"><h2 id="contact-title">יצירת <em>קשר</em></h2><Ornament /></Reveal>
        <Reveal index={1}>
          <dl className="contact-list">
            {['טלפון', 'דוא"ל'].map((label) => (
              <div key={label}><dt>{label}</dt><dd>{PENDING}</dd></div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/** רישיונות הצילומים מחייבים קרדיט גלוי, ולכן הוא נשמר מחוץ לאזור יצירת הקשר. */
function PhotoCredits() {
  return (
    <aside className="container credits" aria-label="קרדיטים לצילומים">
      <details>
        <summary>קרדיטים לצילומים</summary>
        <p>הצילומים להמחשה בלבד. הם עובדו מהמקור: נחתכו, הרקע הוחלף והצבעים הותאמו. גרסה מעובדת של צילום ברישיון CC BY-SA מוצעת באותו רישיון.</p>
        <ul>
          {imageCredits.map((c) => (
            <li key={c.source}>
              <a href={c.source} target="_blank" rel="noreferrer"><bdi>{c.author}</bdi></a>
              {', '}
              {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noreferrer"><bdi>{c.license}</bdi></a> : c.license}
            </li>
          ))}
        </ul>
      </details>
    </aside>
  );
}

export function HomePage() {
  usePageTitle('דף הבית');
  const api = useShopApi();
  const { hash } = useLocation();
  const { data: categories, failed } = useQuery(useCallback(() => api.getCategories(), [api]));

  // הגעה מעמוד אחר אל חלק בדף: גלילה לאחר שהקטגוריות נטענו והגובה סופי
  useEffect(() => {
    if (categories && hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [categories, hash]);

  return (
    <>
      <Hero />
      <Categories categories={categories} failed={failed} />
      <BooksFeature />
      <About />
      <Contact />
      <PhotoCredits />
    </>
  );
}
