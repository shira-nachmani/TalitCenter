import { useCallback } from 'react';
import { Link } from 'react-router';
import { Icon } from '../components/Icon';
import { Price } from '../components/Price';
import { ProductArt } from '../components/ProductArt';
import { QuantityInput } from '../components/QuantityInput';
import { EmptyState, LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import type { QuotedLine } from '../domain/quote';
import { useCart, useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

function CartRow({ item }: { item: QuotedLine }) {
  const cart = useCart();
  const name = item.product?.name ?? 'מוצר שאינו זמין';
  const image = item.product?.images[0];
  return (
    <li className="cart-row">
      <div className="cart-thumb">{image && <ProductArt image={image} label="" />}</div>
      <div className="cart-info">
        <h2>{item.product ? <Link to={`/product/${item.product.id}`}>{name}</Link> : name}</h2>
        {item.optionLabels.length > 0 && <p className="muted">{item.optionLabels.join(' | ')}</p>}
        {item.status === 'ok' && <p className="muted">מחיר ליחידה: <Price amount={item.unitPrice} /></p>}
        {item.status !== 'ok' && (
          <p className="field-error">
            {item.status === 'sold-out' ? 'המוצר אזל מהמלאי' : 'המוצר או האפשרות שנבחרה אינם זמינים'}. יש להסיר אותו כדי להמשיך.
          </p>
        )}
      </div>
      <div className="cart-actions">
        {item.status === 'ok' && (
          <>
            <QuantityInput value={item.line.quantity} label={`כמות: ${name}`} onChange={(q) => cart.setQuantity(item.key, q)} />
            <strong><Price amount={item.lineTotal} /></strong>
          </>
        )}
        <button type="button" className="link-button" aria-label={`הסרת ${name} מהסל`} onClick={() => cart.remove(item.key)}>
          <Icon name="trash" /> הסרה
        </button>
      </div>
    </li>
  );
}

export function CartPage() {
  usePageTitle('סל הקניות');
  const { lines } = useCart();
  const api = useShopApi();
  const { latest: quote, failed } = useQuery(useCallback(() => api.quoteCart(lines), [api, lines]));

  if (lines.length === 0) return <EmptyState title="סל הקניות ריק"><p>עדיין לא נוספו מוצרים לסל.</p></EmptyState>;
  if (failed) return <LoadError />;
  if (!quote) return <Loading />;

  return (
    <div className="container section">
      <h1>סל הקניות</h1>
      <div className="with-summary">
        <ul className="cart-list">{quote.lines.map((item) => <CartRow key={item.key} item={item} />)}</ul>
        <aside className="summary" aria-label="סיכום הסל">
          <p className="summary-row total"><span>סכום ביניים</span><Price amount={quote.subtotal} /></p>
          <p className="muted">דמי המשלוח מחושבים לפי הכתובת בדף התשלום, החל מ-50 ₪</p>
          {quote.linesValid
            ? <Link className="button" to="/checkout">מעבר לתשלום <Icon name="forward" /></Link>
            : <p className="field-error" role="alert">כדי להמשיך יש להסיר מהסל את המוצרים שאינם זמינים.</p>}
        </aside>
      </div>
    </div>
  );
}
