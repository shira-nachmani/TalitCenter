import { useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Icon } from '../components/Icon';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { heroMedia } from '../config';
import { imageCredits, photo } from '../data/images';
import type { Category } from '../domain/types';
import { useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">טלית סנטר</p>
          <h1><span>המרכז הגדול</span> <span>לתשמישי קדושה</span> <span>וספרי עור</span></h1>
          <Link className="button light" to="/#categories">לכל הקטגוריות <Icon name="forward" /></Link>
        </div>
        <div className="hero-visual">
          <div className="hero-main">
            {heroMedia.type === 'video'
              // preload="none": ההסרטה אינה מעכבת את הקטגוריות
              ? <video controls playsInline preload="none" src={heroMedia.src} poster={heroMedia.poster} aria-label={heroMedia.label} />
              : <Photo image={heroMedia.image} eager />}
          </div>
          <div className="hero-detail"><Photo image={photo('siddur-burgundy')} eager /></div>
        </div>
      </div>
    </section>
  );
}

function Categories({ categories, failed }: { categories: Category[] | undefined; failed: boolean }) {
  return (
    <section id="categories" className="container home-section" aria-labelledby="categories-title">
      <Reveal className="section-head">
        <h2 id="categories-title">קטגוריות החנות</h2>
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
        <h2 id="feature-title">ספרי קודש</h2>
        <p>מחזורים, סידורי עור וסידורי שמחונים.</p>
        <Link className="button light" to="/category/books">לספרי הקודש <Icon name="forward" /></Link>
      </Reveal>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container home-section about" aria-labelledby="about-title">
      <Reveal className="about-photo"><Photo image={photo('bag-velvet-burgundy')} /></Reveal>
      <Reveal index={1} className="about-text">
        <h2 id="about-title">אודות</h2>
        <p className="lead">טליתות, כיסויים, ספרי קודש, עטרות וכיפות, לצד הטבעה ורקמה לפי בחירת הלקוח.</p>
        <p className="pending">סיפור החנות יתווסף כאן לאחר שיתקבל מבעל החנות.</p>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="section-head"><h2 id="contact-title">יצירת קשר</h2></Reveal>
        <Reveal index={1}>
          <dl className="contact-list">
            {['כתובת', 'טלפון', 'דוא"ל', 'שעות פעילות'].map((label) => (
              <div key={label}><dt>{label}</dt><dd>יושלם בהמשך</dd></div>
            ))}
          </dl>
        </Reveal>
        <details className="credits">
          <summary>קרדיטים לצילומים</summary>
          <p>הצילומים להמחשה בלבד. הם נחתכו והוקטנו מהמקור.</p>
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
      </div>
    </section>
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
    </>
  );
}
