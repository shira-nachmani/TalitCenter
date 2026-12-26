/** הלוגו נמצא ב-public/logo.webp, על רקע שקוף. */
export const LOGO = { src: '/logo.webp', width: 756, height: 664 };

export const DEMO_NOTICE = 'אתר הדגמה, לא מתבצעת הזמנה או חיוב';

/** רקעים בתיקיית public/backdrops: בד מעובד לפתיח, ושולי טלית לרצועת האווירה. */
export const HERO_BACKDROP = '/backdrops/drape.webp';

export interface HeroVideo {
  src: string;
  /** תמונה שמוצגת עד שההסרטה נטענת. */
  poster: string;
}

/**
 * ההסרטה של הפתיח. כל עוד היא חסרה מוצג הלוגו.
 * להחלפה: לשמור את הקבצים ב-public ולכתוב כאן { src: '/hero.mp4', poster: '/hero.webp' }.
 */
export const heroVideo: HeroVideo | undefined = undefined;
