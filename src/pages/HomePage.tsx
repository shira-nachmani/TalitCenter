import { useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { HeroVideoPlayer } from '../components/HeroVideoPlayer';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { HERO_BACKDROP, heroVideo, type HeroVideo } from '../config';
import { imageCredits, photo } from '../data/images';
import { branches, PENDING, type Branch } from '../data/store';
import type { Category } from '../domain/types';
import { useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

/** מפריד בין אזורים: קו כסף עם עיטור קטן במרכז. */
function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <svg viewBox="0 0 120 28">
        <path d="M60 5l9 9-9 9-9-9zM60 10l4 4-4 4-4-4z" />
        <path d="M45 14c-6-9-17-9-19-2-1 5 6 7 8 3M45 14c-5 7-12 9-18 7M75 14c6-9 17-9 19-2 1 5-6 7-8 3M75 14c5 7 12 9 18 7" />
      </svg>
    </div>
  );
}

export function Hero({ video }: { video: HeroVideo | undefined }) {
  return (
    <section id="home" className={video ? 'hero has-video' : 'hero'}>
      <img className="hero-backdrop" src={HERO_BACKDROP} alt="" fetchPriority="high" />
      {video ? <HeroVideoPlayer video={video} /> : (
        <div className="hero-logo"><Logo alt="הלוגו של טלית סנטר" /><span className="hero-shine" aria-hidden="true" /></div>
      )}
      <div className="container hero-text">
        <Divider />
        <h1><span>המרכז הגדול</span> <span><em>לתשמישי קדושה</em> וספרי עור</span></h1>
        <Link className="button ghost" to="/#categories">לכל הקטגוריות <Icon name="forward" /></Link>
      </div>
    </section>
  );
}

function Categories({ categories, failed }: { categories: Category[] | undefined; failed: boolean }) {
  return (
    <section id="categories" className="categories" aria-labelledby="categories-title">
      <Divider />
      <div className="container">
        <Reveal className="lux-head">
          <p className="overline">תשמישי קדושה וספרי עור</p>
          <h2 id="categories-title">קטגוריות <em>החנות</em></h2>
        </Reveal>
        {failed && <LoadError />}
        {!categories && !failed && <Loading />}
        <ul className="category-grid">
          {categories?.map((c, i) => (
            <Reveal as="li" key={c.id} index={i % 4}>
              <Link className="tile" to={`/category/${c.id}`}>
                <Photo image={c.image} decorative />
                <span className="tile-label"><h3>{c.name}</h3><Icon name="forward" /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** רצועת אווירה לכל רוחב המסך. section, כדי שהסימן בסרגל ייעלם בה. */
function Atmosphere() {
  return <section className="atmosphere" aria-hidden="true"><img src="/backdrops/tallit.webp" alt="" loading="lazy" /></section>;
}

function BooksFeature() {
  return (
    <section className="feature" aria-labelledby="feature-title">
      <div className="container feature-grid">
        <Reveal className="feature-text">
          <p className="overline">טלית סנטר</p>
          <h2 id="feature-title">ספרי <em>קודש</em></h2>
          <p className="feature-note"><strong>מחזורים</strong>, <strong>סידורי עור</strong> וסידורי שמחונים.</p>
          <Link className="button ghost" to="/category/books">לספרי הקודש <Icon name="forward" /></Link>
        </Reveal>
        <Reveal index={1} className="framed"><Photo image={photo('books-silver')} decorative /></Reveal>
      </div>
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
    <section id="about" className="about-section" aria-label="אודות">
      <Divider />
      <div className="container">
      <div className="about">
        <Reveal className="framed about-photo"><Photo image={photo('tallit-draped')} /></Reveal>
        <Reveal index={1} className="about-text">
          <p className="overline">אודות</p>
          <h2>טלית סנטר – המרכז <em>לתשמישי קדושה</em></h2>
          <p className="lead">ברוכים הבאים לטלית סנטר, הבית <strong>לטליתות, לציציות, לכיפות ולתשמישי קדושה</strong>.</p>
          <p>אנו מאמינים שחפץ של מצווה ראוי ל<strong>בחירה מוקפדת</strong>, ולכן תמצאו אצלנו מגוון רחב <strong>לכל גיל, לכל סגנון ולכל מנהג</strong>.</p>
          <p>בין אם אתם מחפשים טלית לחתן, סט לבר מצווה, מתנה מכובדת או פריט לשימוש יומיומי, נשמח לעזור לכם למצוא את המתאים לכם, <strong>בסבלנות ובמאור פנים</strong>.</p>
          <p><strong>שלושת הסניפים שלנו</strong> בבני ברק ובירושלים עומדים לרשותכם, ונשמח לראותכם.</p>
        </Reveal>
      </div>
      <ul className="branch-grid">
        {branches.map((b, i) => <Reveal as="li" key={b.id} index={i}><BranchCard branch={b} /></Reveal>)}
      </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <Divider />
      <div className="container">
        <Reveal className="lux-head"><p className="overline">טלית סנטר</p><h2 id="contact-title">יצירת <em>קשר</em></h2></Reveal>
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
      <Hero video={heroVideo} />
      <Categories categories={categories} failed={failed} />
      <Atmosphere />
      <BooksFeature />
      <About />
      <Contact />
      <PhotoCredits />
    </>
  );
}
