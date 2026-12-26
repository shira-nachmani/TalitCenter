import { photo } from './data/images';
import type { ProductImage } from './domain/types';

/** הלוגו נמצא ב-public/logo.webp, על רקע שקוף. */
export const LOGO = { src: '/logo.webp', width: 756, height: 664 };

/** החלפת התמונה הראשית בהסרטה נעשית כאן בלבד. הקבצים נשמרים בתיקיית public. */
export type HeroMedia =
  | { type: 'image'; image: ProductImage }
  | { type: 'video'; src: string; poster: string; label: string };

export const heroMedia: HeroMedia = { type: 'image', image: photo('tallit-draped') };

export const DEMO_NOTICE = 'אתר הדגמה, לא מתבצעת הזמנה או חיוב';
