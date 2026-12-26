import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Icon } from '../components/Icon';
import { Price } from '../components/Price';
import { ProductArt } from '../components/ProductArt';
import { QuantityInput } from '../components/QuantityInput';
import { EmptyState, LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { missingOptions } from '../domain/cart';
import type { Category, Product, SelectedOptions } from '../domain/types';
import { useCart, useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const image = product.images[index];
  return (
    <div className="gallery">
      {image && <ProductArt image={image} label={`איור לדוגמה: ${product.name}`} eager />}
      {product.images.length > 1 && (
        <div className="thumbs">
          {product.images.map((thumb, i) => (
            <button key={i} type="button" aria-label={`הצגת תמונה ${i + 1}`} aria-pressed={i === index} onClick={() => setIndex(i)}>
              <ProductArt image={thumb} label="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function BuyForm({ product }: { product: Product }) {
  const cart = useCart();
  const [selected, setSelected] = useState<SelectedOptions>({});
  const [quantity, setQuantity] = useState(1);
  const [showErrors, setShowErrors] = useState(false);
  const [added, setAdded] = useState(false);
  const missing = showErrors ? missingOptions(product, selected) : [];

  function addToCart() {
    const [firstMissing] = missingOptions(product, selected);
    if (firstMissing) {
      setShowErrors(true);
      setAdded(false);
      document.querySelector<HTMLInputElement>(`input[name="option-${firstMissing}"]`)?.focus();
      return;
    }
    cart.add({ productId: product.id, options: selected, quantity });
    setShowErrors(false);
    setAdded(true);
  }

  return (
    <form className="buy-form" noValidate onSubmit={(e) => { e.preventDefault(); addToCart(); }}>
      {product.options.map((option) => {
        const errorId = `error-${option.id}`;
        const invalid = missing.includes(option.id);
        return (
          <fieldset key={option.id} className={invalid ? 'invalid' : undefined} aria-describedby={invalid ? errorId : undefined}>
            <legend>{option.label} <span className="required">(חובה)</span></legend>
            <div className="chips">
              {option.values.map((v) => (
                <label key={v.id} className="chip">
                  <input
                    type="radio" name={`option-${option.id}`} value={v.id} checked={selected[option.id] === v.id}
                    onChange={() => { setSelected({ ...selected, [option.id]: v.id }); setAdded(false); }}
                  />
                  <span>{v.label}</span>
                </label>
              ))}
            </div>
            {invalid && <p id={errorId} className="field-error" role="alert">יש לבחור {option.label}</p>}
          </fieldset>
        );
      })}
      <div>
        <p className="field-label">כמות</p>
        <QuantityInput value={quantity} label="כמות" onChange={(q) => { setQuantity(q); setAdded(false); }} />
      </div>
      <button type="submit" className="button">הוספה לסל</button>
      <div role="status">
        {added && (
          <div className="notice success">
            <p><Icon name="check" /> המוצר נוסף לסל</p>
            <div className="actions">
              <Link className="button" to="/cart">מעבר לסל</Link>
              <Link className="button secondary" to={`/category/${product.categoryId}`}>המשך קנייה</Link>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}

function ProductDetails({ product, category }: { product: Product; category: Category | undefined }) {
  return (
    <div className="container section">
      <nav className="breadcrumb" aria-label="מיקום באתר">
        <Link to="/">דף הבית</Link> <span aria-hidden="true">‹</span>{' '}
        {category && <><Link to={`/category/${category.id}`}>{category.name}</Link> <span aria-hidden="true">‹</span>{' '}</>}
        <span aria-current="page">{product.name}</span>
      </nav>
      <div className="product-layout">
        <Gallery product={product} />
        <div>
          <h1>{product.name}</h1>
          <p className="product-price"><Price amount={product.price} /> <small>מחיר לדוגמה</small></p>
          <p className={product.available ? 'in-stock' : 'sold-out'}>{product.available ? 'זמין להזמנה' : 'אזל מהמלאי'}</p>
          <p>{product.description}</p>
          {product.available
            ? <BuyForm product={product} />
            : <p className="notice">המוצר אזל, ואי אפשר להוסיף אותו לסל.</p>}
        </div>
      </div>
    </div>
  );
}

export function ProductPage() {
  const { productId = '' } = useParams();
  const api = useShopApi();
  const { data, failed } = useQuery(useCallback(async () => {
    const [product, categories] = await Promise.all([api.getProduct(productId), api.getCategories()]);
    return { product, category: categories.find((c) => c.id === product?.categoryId) };
  }, [api, productId]));
  usePageTitle(data?.product?.name);

  if (failed) return <LoadError />;
  if (!data) return <Loading />;
  if (!data.product) return <EmptyState title="המוצר לא נמצא" />;
  return <ProductDetails key={data.product.id} product={data.product} category={data.category} />;
}
