import { useCallback } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { Price } from '../components/Price';
import { Photo } from '../components/Photo';
import { Reveal } from '../components/Reveal';
import { EmptyState, LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { filterProducts, readFilters, toggleFilter } from '../domain/filters';
import type { Product } from '../domain/types';
import { useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

function ProductCard({ product }: { product: Product }) {
  return (
    <Link className={product.available ? 'card lift' : 'card lift is-sold-out'} to={`/product/${product.id}`}>
      <Photo image={product.images[0]} decorative tagged />
      <h2>{product.name}</h2>
      <p className="card-price"><Price amount={product.price} /> <small>מחיר לדוגמה</small></p>
      {!product.available && <p className="sold-out">אזל מהמלאי</p>}
    </Link>
  );
}

export function CategoryPage() {
  const { categoryId = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const api = useShopApi();
  const { data, failed } = useQuery(useCallback(async () => {
    const [categories, products] = await Promise.all([api.getCategories(), api.getProducts(categoryId)]);
    return { category: categories.find((c) => c.id === categoryId), products };
  }, [api, categoryId]));
  usePageTitle(data?.category?.name);

  if (failed) return <LoadError />;
  if (!data) return <Loading />;
  if (!data.category) return <EmptyState title="הקטגוריה לא נמצאה" />;

  const { category, products } = data;
  const active = readFilters(params, category.filters);
  const visible = filterProducts(products, active);
  const hasFilters = Object.values(active).some((v) => v.length > 0);

  return (
    <>
      <div className="page-banner">
        <div className="banner-photo"><Photo image={category.image} decorative eager /></div>
        <div className="container">
          <nav className="breadcrumb" aria-label="מיקום באתר"><Link to="/">דף הבית</Link> <span aria-hidden="true">‹</span> <span aria-current="page">{category.name}</span></nav>
          <h1>{category.name}</h1>
        </div>
      </div>
      <div className="container section">
      <div className="filters" role="group" aria-label="סינון מוצרים">
        {category.filters.map((group) => (
          <fieldset key={group.id}>
            <legend>{group.label}</legend>
            <div className="chips">
              {group.values.map((v) => (
                <label key={v.id} className="chip">
                  <input
                    type="checkbox" checked={active[group.id]?.includes(v.id) ?? false}
                    onChange={() => setParams(toggleFilter(params, group.id, v.id), { replace: true, preventScrollReset: true })}
                  />
                  <span>{v.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="results-row">
        <p role="status">מוצרים מוצגים: {visible.length}</p>
        {hasFilters && <button type="button" className="link-button" onClick={() => setParams({}, { replace: true })}>ניקוי הסינון</button>}
      </div>
      {visible.length === 0 && <p className="status">לא נמצאו מוצרים שמתאימים לסינון.</p>}
      <ul className="product-grid">
        {visible.map((p, i) => <Reveal as="li" key={p.id} index={i}><ProductCard product={p} /></Reveal>)}
      </ul>
      </div>
    </>
  );
}
