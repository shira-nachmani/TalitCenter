import { useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Icon } from '../components/Icon';
import { ProductArt } from '../components/ProductArt';
import { LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { heroMedia } from '../config';
import { useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

function HeroVisual() {
  if (heroMedia.type === 'video') {
    // preload="none": ההסרטה אינה מעכבת את הקטגוריות
    return <video controls playsInline preload="none" src={heroMedia.src} poster={heroMedia.poster} aria-label={heroMedia.label} />;
  }
  if (heroMedia.type === 'image') return <img src={heroMedia.src} alt={heroMedia.alt} />;
  return <ProductArt image={{ type: 'art', art: 'tallit', tone: 'navy' }} label="איור של טלית מקופלת" eager />;
}

export function HomePage() {
  usePageTitle('דף הבית');
  const api = useShopApi();
  const { hash } = useLocation();
  const { data: categories, failed } = useQuery(useCallback(() => api.getCategories(), [api]));

  // הגעה מעמוד אחר אל "לכל הקטגוריות": גלילה לאחר שהקטגוריות נטענו
  useEffect(() => {
    if (categories && hash === '#categories') document.getElementById('categories')?.scrollIntoView();
  }, [categories, hash]);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>המרכז הגדול לתשמישי קדושה וספרי עור</h1>
            <Link className="button" to="/#categories">לכל הקטגוריות <Icon name="forward" /></Link>
          </div>
          <div className="hero-media"><HeroVisual /></div>
        </div>
      </section>
      <section id="categories" className="container section" aria-labelledby="categories-title">
        <h2 id="categories-title" className="section-title">קטגוריות החנות</h2>
        {failed && <LoadError />}
        {!categories && !failed && <Loading />}
        <ul className="category-grid">
          {categories?.map((c) => (
            <li key={c.id}>
              <Link className="card" to={`/category/${c.id}`}>
                <ProductArt image={c.image} label="" />
                <h3>{c.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
