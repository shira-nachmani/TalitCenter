import { useCallback, useEffect, useRef, useState, type FormEvent, type HTMLInputTypeAttribute } from 'react';
import { Link } from 'react-router';
import { Price } from '../components/Price';
import { EmptyState, LoadError, Loading } from '../components/Status';
import { usePageTitle } from '../components/usePageTitle';
import { DEMO_NOTICE } from '../config';
import { emptyDetails, validateDetails, type CheckoutDetails, type CheckoutErrors } from '../domain/checkoutForm';
import type { CartQuote } from '../domain/quote';
import type { OrderConfirmation } from '../services/shopApi';
import { useCart, useShopApi } from '../state/contexts';
import { useQuery } from '../state/useQuery';

const NO_SHIPPING = 'אין מחיר משלוח ליישוב הזה, ולכן אי אפשר להזמין אליו. אפשר לבחור יישוב מהרשימה.';

interface FieldConfig {
  name: keyof CheckoutDetails;
  label: string;
  type?: HTMLInputTypeAttribute;
  ltr?: boolean;
  optional?: boolean;
}

const contactFields: FieldConfig[] = [
  { name: 'fullName', label: 'שם מלא' },
  { name: 'phone', label: 'טלפון', type: 'tel', ltr: true },
  { name: 'email', label: 'דוא"ל', type: 'email', ltr: true },
];
const addressFields: FieldConfig[] = [
  { name: 'city', label: 'יישוב' },
  { name: 'street', label: 'רחוב' },
  { name: 'houseNumber', label: 'מספר בית' },
  { name: 'apartment', label: 'דירה, כניסה וקומה', optional: true },
];

function Summary({ quote }: { quote: CartQuote }) {
  return (
    <>
      <ul className="summary-lines">
        {quote.lines.map((l) => (
          <li key={l.key}>
            <span>
              {l.product?.name ?? 'מוצר שאינו זמין'} × {l.line.quantity}
              {l.optionLabels.length > 0 && <small>{l.optionLabels.join(' | ')}</small>}
            </span>
            <Price amount={l.lineTotal} />
          </li>
        ))}
      </ul>
      <p className="summary-row"><span>מחיר המוצרים</span><Price amount={quote.subtotal} /></p>
      <p className="summary-row">
        <span>דמי משלוח</span>
        {quote.shipping.status === 'ok' ? <Price amount={quote.shipping.price} /> : <span className="muted">לאחר בחירת יישוב</span>}
      </p>
      <p className="summary-row total">
        <span>סכום סופי</span>
        {quote.total === null ? <span className="muted">טרם חושב</span> : <Price amount={quote.total} />}
      </p>
    </>
  );
}

function Confirmation({ order }: { order: OrderConfirmation }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="container section confirmation">
      <h1 ref={heading} tabIndex={-1}>ההדגמה הושלמה</h1>
      <p>מספר הזמנה לדוגמה: <bdi dir="ltr" className="order-number">{order.orderNumber}</bdi></p>
      <p className="notice">{DEMO_NOTICE}. הפרטים שהוזנו לא נשמרו ולא נשלחו.</p>
      <div className="summary"><Summary quote={order.quote} /></div>
      <Link className="button" to="/">חזרה לדף הבית</Link>
    </div>
  );
}

export function CheckoutPage() {
  usePageTitle('תשלום');
  const cart = useCart();
  const api = useShopApi();
  // פרטי הלקוח נמצאים רק כאן, בזיכרון העמוד. אין לשמור, לשלוח או לרשום אותם ביומן.
  const [details, setDetails] = useState(emptyDetails);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [cityTouched, setCityTouched] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [order, setOrder] = useState<OrderConfirmation | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const { city } = details;
  const { lines } = cart;
  const { data: localities = [] } = useQuery(useCallback(() => api.getShippingLocalities(), [api]));
  const { latest: quote, failed } = useQuery(useCallback(() => api.quoteCart(lines, city), [api, lines, city]));

  if (order) return <Confirmation order={order} />;
  if (lines.length === 0) return <EmptyState title="סל הקניות ריק"><p>כדי להמשיך לתשלום יש להוסיף מוצר לסל.</p></EmptyState>;
  if (failed) return <LoadError />;
  if (!quote) return <Loading />;
  if (!quote.linesValid) {
    return (
      <div className="empty">
        <h1>יש בסל מוצר שאינו זמין</h1>
        <p>יש להסיר אותו כדי להמשיך.</p>
        <Link className="button" to="/cart">חזרה לסל</Link>
      </div>
    );
  }

  const cityUnavailable = cityTouched && quote.shipping.status === 'unavailable';
  const visibleErrors: CheckoutErrors = { ...errors, ...(cityUnavailable && { city: NO_SHIPPING }) };

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitFailed(false);
    const found = validateDetails(details);
    const current = await api.quoteCart(lines, city).catch(() => null);
    if (!current) return setSubmitFailed(true);
    if (!found.city && current.shipping.status !== 'ok') found.city = NO_SHIPPING;
    setErrors(found);
    const first = [...contactFields, ...addressFields].find((f) => found[f.name]);
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`#field-${first.name}`)?.focus();
      return;
    }
    try {
      const confirmation = await api.placeOrder(lines, city);
      setDetails(emptyDetails);
      setOrder(confirmation);
      cart.clear();
    } catch {
      setSubmitFailed(true);
    }
  }

  function renderField({ name, label, type = 'text', ltr, optional }: FieldConfig) {
    const error = visibleErrors[name];
    return (
      <div key={name} className="field">
        <label htmlFor={`field-${name}`}>{label}{optional && ' (לא חובה)'}</label>
        <input
          id={`field-${name}`} type={type} dir={ltr ? 'ltr' : undefined} autoComplete="off"
          list={name === 'city' ? 'localities' : undefined}
          value={details[name]} required={!optional}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `error-${name}` : undefined}
          onChange={(e) => {
            setDetails({ ...details, [name]: e.target.value });
            setErrors({ ...errors, [name]: undefined });
            if (name === 'city') setCityTouched(false);
          }}
          onBlur={name === 'city' ? () => setCityTouched(true) : undefined}
        />
        {error && <p id={`error-${name}`} className="field-error" role="alert">{error}</p>}
      </div>
    );
  }

  return (
    <div className="container section">
      <h1>תשלום</h1>
      <form ref={form} className="with-summary" noValidate autoComplete="off" onSubmit={(e) => void submit(e)}>
        <div>
          <p className="notice">זהו עמוד הדגמה. הפרטים אינם נשמרים ואינם נשלחים, ומומלץ להזין פרטים בדויים.</p>
          <fieldset className="panel"><legend>פרטי המזמין</legend>{contactFields.map(renderField)}</fieldset>
          <fieldset className="panel">
            <legend>כתובת למשלוח</legend>
            {addressFields.map(renderField)}
            <datalist id="localities">{localities.map((l) => <option key={l} value={l} />)}</datalist>
          </fieldset>
        </div>
        <aside className="summary" aria-label="סיכום ההזמנה">
          <h2>סיכום ההזמנה</h2>
          <div aria-live="polite"><Summary quote={quote} /></div>
          <p className="muted">מחירי המשלוח הם לדוגמה בלבד.</p>
          <button type="submit" className="button">סיום הזמנה (הדגמה)</button>
          {submitFailed && <p className="field-error" role="alert">הפעולה לא הושלמה. יש לנסות שוב.</p>}
        </aside>
      </form>
    </div>
  );
}
