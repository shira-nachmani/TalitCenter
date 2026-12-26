import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { DEMO_NOTICE } from '../config';
import { Hero } from '../pages/HomePage';
import { demoShopApi } from '../services/demoShopApi';

function Location() {
  const { pathname, search } = useLocation();
  return <div data-testid="location">{pathname + search}</div>;
}
function open(path: string) {
  render(<MemoryRouter initialEntries={[path]}><App api={demoShopApi} /><Location /></MemoryRouter>);
  return userEvent.setup();
}
const saveCart = (lines: unknown) => localStorage.setItem('tallit-center-cart', JSON.stringify(lines));
const kippa = { productId: 'kippa-kids', options: {}, quantity: 2 };

describe('האתר', () => {
  it.each(['/', '/category/tallitot', '/product/tallit-classic', '/cart', '/checkout'])('הודעת ההדגמה מוצגת ב-%s', async (path) => {
    open(path);
    expect(await screen.findByRole('heading', { level: 1 })).toBeDefined();
    expect(screen.getByRole('note').textContent).toBe(DEMO_NOTICE);
  });

  it('"דף הבית" גולל לראש העמוד, וגם חוזר אליו מעמוד אחר', async () => {
    const user = open('/#about');
    const scroll = vi.mocked(window.scrollTo);
    const nav = screen.getByRole('navigation', { name: 'ניווט ראשי' });
    scroll.mockClear();
    await user.click(within(nav).getByRole('link', { name: 'דף הבית' }));
    expect(scroll).toHaveBeenCalledWith({ top: 0 });
    expect(screen.getByTestId('location').textContent).toBe('/');

    await user.click(screen.getByRole('link', { name: /סל קניות/ }));
    scroll.mockClear();
    await user.click(within(nav).getByRole('link', { name: 'דף הבית' }));
    expect(scroll).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
    expect(await screen.findByRole('region', { name: 'קטגוריות החנות' })).toBeDefined();
  });

  it('יצירת קשר כוללת טלפון ודוא"ל בלבד, בלי קישורים, ובאודות שלושה סניפים', () => {
    open('/');
    const contact = screen.getByRole('region', { name: 'יצירת קשר' });
    expect(within(contact).getAllByRole('term').map((t) => t.textContent)).toEqual(['טלפון', 'דוא"ל']);
    expect(within(contact).queryByRole('link')).toBeNull();
    expect(within(screen.getByRole('region', { name: 'אודות' })).getAllByRole('link').map((a) => a.getAttribute('href')))
      .toEqual(['tel:036167090', 'tel:025023828', 'tel:025003011']);
  });

  it('כשיש הסרטה היא מחליפה את הלוגו בפתיח, ואפשר לעצור אותה', async () => {
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    render(<MemoryRouter><Hero video={{ src: '/hero.mp4', poster: '/hero.webp' }} /></MemoryRouter>);
    expect(screen.queryByRole('img', { name: 'הלוגו של טלית סנטר' })).toBeNull();
    await userEvent.setup().click(screen.getByRole('button', { name: 'עצירת ההסרטה' }));
    expect(pause).toHaveBeenCalled();
  });

  it('הסינון מצמצם מוצרים ונשמר בכתובת', async () => {
    const user = open('/category/kippot');
    await user.click(await screen.findByRole('checkbox', { name: 'כותנה' }));
    expect(screen.getByText('מוצרים מוצגים: 1')).toBeDefined();
    expect(screen.getByTestId('location').textContent).toBe('/category/kippot?type=cotton');
  });

  it('בלי בחירת אפשרות מוצגת הודעה ליד השדה והסל נשאר ריק', async () => {
    const user = open('/product/bag-leather');
    await user.click(await screen.findByRole('button', { name: 'הוספה לסל' }));
    const group = screen.getByRole('group', { name: /צבע/ });
    expect(within(group).getByRole('alert').textContent).toContain('יש לבחור צבע');
    expect(localStorage.getItem('tallit-center-cart')).toBe('[]');
  });

  it('מוצר שאזל אינו ניתן להוספה', async () => {
    open('/product/tallit-white');
    expect(await screen.findByText('אזל מהמלאי')).toBeDefined();
    expect(screen.queryByRole('button', { name: 'הוספה לסל' })).toBeNull();
  });

  it('מוצר שאזל בסל חוסם מעבר לתשלום עד להסרתו', async () => {
    saveCart([kippa, { productId: 'kippa-kids-velvet', options: {}, quantity: 1 }]);
    const user = open('/cart');
    await user.click(await screen.findByRole('button', { name: 'הסרת כיפת קטיפה לילדים מהסל' }));
    expect(await screen.findByRole('link', { name: 'מעבר לתשלום' })).toBeDefined();
  });

  it('יישוב ללא מחיר משלוח חוסם את סיום ההזמנה', async () => {
    saveCart([kippa]);
    const user = open('/checkout');
    await user.type(await screen.findByLabelText('יישוב'), 'אילת');
    await user.click(screen.getByRole('button', { name: 'סיום הזמנה (הדגמה)' }));
    expect(await screen.findByText(/אין מחיר משלוח ליישוב הזה/)).toBeDefined();
    expect(screen.queryByText('ההדגמה הושלמה')).toBeNull();
  });

  it('מסלול מלא, ופרטי הלקוח אינם נשמרים ואינם נשלחים', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const storageSpy = vi.spyOn(Storage.prototype, 'setItem');
    const user = open('/');
    const categories = await screen.findByRole('region', { name: 'קטגוריות החנות' });
    await user.click(await within(categories).findByRole('link', { name: /כיסויים לטלית/ }));
    await user.click(await screen.findByRole('link', { name: /כיסוי עור לטלית/ }));
    await user.click(await screen.findByRole('radio', { name: 'שחור' }));
    await user.click(screen.getByRole('button', { name: 'הוספה לסל' }));
    await user.click(screen.getByRole('link', { name: 'מעבר לסל' }));
    await user.click(await screen.findByRole('link', { name: 'מעבר לתשלום' }));

    const secrets = ['שם בדוי לבדיקה', '0501234567', 'secret@example.com', 'רחוב סודי'];
    await user.type(await screen.findByLabelText('שם מלא'), secrets[0]!);
    await user.type(screen.getByLabelText('טלפון'), secrets[1]!);
    await user.type(screen.getByLabelText('דוא"ל'), secrets[2]!);
    await user.type(screen.getByLabelText('יישוב'), 'בני ברק');
    await user.type(screen.getByLabelText('רחוב'), secrets[3]!);
    await user.type(screen.getByLabelText('מספר בית'), '7');
    await waitFor(() => expect(screen.getByText('₪\u00a0450', { normalizer: (s) => s })).toBeDefined());
    await user.click(screen.getByRole('button', { name: 'סיום הזמנה (הדגמה)' }));

    expect(await screen.findByRole('heading', { name: 'ההדגמה הושלמה' })).toBeDefined();
    expect(screen.getByText(/^DEMO-\d{6}$/)).toBeDefined();
    expect(localStorage.getItem('tallit-center-cart')).toBe('[]');
    const written = JSON.stringify(storageSpy.mock.calls);
    secrets.forEach((s) => expect(written).not.toContain(s));
    expect(sessionStorage).toHaveLength(0);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByTestId('location').textContent).toBe('/checkout');
  });
});
