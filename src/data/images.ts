import type { ProductImage } from '../domain/types';

/**
 * רשימת הצילומים. כל מפתח הוא שם הקובץ: public/images/<מפתח>.webp
 * כל הצילומים עובדו לסדרה אחידה: 1200x1200, אותו רקע, תאורה וצל, וגוני כחול וכסף.
 * להחלפת צילום: שמרו קובץ חדש באותו שם, ועדכנו כאן את התיאור והקרדיט.
 */
interface ImageAsset {
  alt: string;
  /** נקודת המיקוד בחיתוך, בתחביר object-position. */
  position?: string;
  credit: Credit;
}

export interface Credit {
  author: string;
  license: string;
  licenseUrl?: string;
  source: string;
}

const BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' };
const BY_SA_3 = { license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' };
const BY_4 = { license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0' };
const BY_2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' };
const CC0 = { license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const PD = { license: 'נחלת הכלל' };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

const krakowTallit: Credit = { author: 'RDW MIC', ...PD, source: commons('Szal_modlitewny_z_domu_Szymona_Klugera_w_O%C5%9Bwi%C4%99cimiu,_M%C5%BB_333-O_01.jpg') };
const silesiaTallit: Credit = { author: 'Silar', ...BY_SA_4, source: commons('02022_0566_Tallit,_Silesia.jpg') };
const crystalsCredit: Credit = { author: 'Hartmut Schmidt Heidelberg', ...BY_SA_4, source: commons('Arranged_rhinestones,_Swarovski_shop_in_Lugano.jpg') };
const machzorCredit: Credit = { author: 'Danielrosehill', ...BY_4, source: commons('Jewish_daily_prayer_book_(siddur).jpg') };
const knittedCredit: Credit = { author: 'Maor X', ...BY_SA_4, source: commons('Knitted_kippot_(personal_collection).jpg') };

const assets = {
  'tallit-folded': { alt: 'טלית צמר מקופלת עם פסים שחורים', credit: { author: 'Mushki Brichta', ...BY_SA_4, source: commons('%D7%98%D7%9C%D7%99%D7%AA_%D7%9E%D7%A7%D7%95%D7%A4%D7%9C%D7%AA.jpg') } },
  'bag-velvet-silver': { alt: 'רקמת כסף והמילה טלית על קטיפה כהה', credit: { author: 'Chenspec', ...BY_SA_4, source: commons('Judaism_in_Ashdod,_September_2024_39.jpg') } },
  'leather-embossed': { alt: 'רצועות עור עם דוגמאות הטבעה', credit: { author: 'JPotgieter', ...PD, source: commons('Stamping_on_Leather.jpg') } },
  'tallit-draped': { alt: 'טלית צמר עם פסים שחורים', credit: krakowTallit },
  'tallit-stripes': { alt: 'פסים שחורים וגדילים בשולי טלית צמר', credit: krakowTallit },
  'tallit-black': { alt: 'טלית תלויה עם פסים שחורים', credit: silesiaTallit },
  'tzitzit-white': { alt: 'ציצית לבנה קשורה, מקרוב', credit: { author: 'DRosenbach', ...PD, source: commons('Tzitzis_Shot.JPG') } },
  'tallit-katan': { alt: 'טלית קטן לבנה', credit: { author: 'Maor X', ...BY_SA_4, source: commons('Tallit_katan.jpg') } },
  'tzitzit-undershirt': { alt: 'גופיית ציצית לבנה על קולב, מקרוב', credit: { author: 'Maor X', ...BY_SA_4, source: commons('T-shirt_style_tallit_katan.jpg') } },
  'bag-velvet-burgundy': { alt: 'כיסוי קטיפה בורדו לטלית עם רקמת כסף', credit: { author: 'Makaristos', ...PD, source: commons('Tallit-bag.jpg') } },
  'bag-velvet-blue': { alt: 'כיסוי קטיפה כחול עם רקמה', credit: { author: 'Effi B', ...BY_SA_3, source: commons('Tefilin%27s_bag.jpg') } },
  'leather-brown': { alt: 'מרקם עור בגוון כחול כהה', credit: { author: 'Athaniel', ...BY_SA_3, source: commons('Basane(Cuir).jpg') } },
  'leather-burgundy': { alt: 'יריעות עור בגוון בורדו', credit: { author: 'm0851', ...CC0, source: commons('A_bunch_of_magenta_leather.jpg') } },
  'books-silver': { alt: 'ספרי קודש בכריכות מתכת מעוטרות', credit: { author: 'Chennaidl', ...BY_SA_4, source: commons('Books_from_Madras_Synagogue_(2).jpg') } },
  'books-shelf': { alt: 'סידורים על מדף', credit: { author: 'Daniel Ventura', ...BY_SA_4, source: commons('Itzkovitz_Synagogue_08.jpg') } },
  'siddur-burgundy': { alt: 'סידור בכריכה בורדו עם הטבעה', credit: { author: 'Brian Jeffery Beggerly', ...BY_2, source: commons('A_Siddur.jpg') } },
  'siddur-black': { alt: 'סידור בכריכה כהה', credit: { author: 'Jukka Wallin', ...BY_SA_4, source: commons('The_Koren_Shalem_Siddur_(Ashkenazi_version).jpg') } },
  'siddur-ivory': { alt: 'מחזור בכריכה בהירה עם הטבעה', credit: machzorCredit },
  'embossed-cover': { alt: 'הטבעה על כריכת ספר, מקרוב', credit: machzorCredit },
  'machzor-title': { alt: 'שער של מחזור ישן', credit: { author: 'Jacek Proszyk', ...CC0, source: commons('Siddur_Machsor.jpg') } },
  'embroidery-silver': { alt: 'רקמת חוטי כסף על קטיפה שחורה', credit: { author: 'Adamreinman', ...BY_SA_4, source: commons('EmbroideryTefillinbagJosephSherman.jpg') } },
  crystals: { alt: 'אבני קריסטל משובצות על רקע כהה', credit: crystalsCredit },
  'crystals-close': { alt: 'אבני קריסטל, מקרוב', credit: crystalsCredit },
  'kippot-table': { alt: 'ארבע כיפות קטיפה וסאטן', credit: { author: 'Gerd Eichmann', ...BY_SA_4, source: commons('Safed-Abuhav-Synagoge-14-Kippot-2010-gje.jpg') } },
  'kippa-velvet': { alt: 'כיפה כחולה עם שוליים מעוטרים', credit: { author: 'RDW MIC', ...PD, source: commons('Zielona_kipa_z_domu_Szymona_Klugera_w_O%C5%9Bwi%C4%99cimiu,_MZ-334-O_01.jpg') } },
  'kippot-knitted': { alt: 'שלוש כיפות סרוגות בכחול ולבן', credit: knittedCredit },
  'kippot-colors': { alt: 'ארבע כיפות סרוגות צבעוניות', credit: knittedCredit },
} satisfies Record<string, ImageAsset>;

export type ImageId = keyof typeof assets;

export function photo(id: ImageId): ProductImage {
  const { alt, position }: ImageAsset = assets[id];
  return { src: `/images/${id}.webp`, alt, position };
}

/** קרדיט אחד לכל מקור, גם כשנחתכו ממנו כמה תמונות. */
export const imageCredits: Credit[] = [
  ...new Map(Object.values(assets).map((a: ImageAsset) => [a.credit.source, a.credit])).values(),
];
export const imageIds = Object.keys(assets) as ImageId[];
