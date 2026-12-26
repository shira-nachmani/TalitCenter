/** החלפת התמונה הראשית בהסרטה נעשית כאן בלבד. הקבצים נשמרים בתיקיית public. */
export type HeroMedia =
  | { type: 'placeholder' }
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; poster: string; label: string };

export const heroMedia: HeroMedia = { type: 'placeholder' };

/** כשיתקבל קובץ לוגו: שמרו אותו ב-public וכתבו כאן את הנתיב, למשל '/logo.png'. */
export const logoSrc: string | null = null;

export const DEMO_NOTICE = 'אתר הדגמה, לא מתבצעת הזמנה או חיוב';
