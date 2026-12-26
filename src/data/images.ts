import type { ProductImage } from '../domain/types';

/**
 * רשימת הצילומים. כל מפתח הוא שם הקובץ: public/images/<מפתח>.webp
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

const assets = {
  'tallit-draped': { alt: 'טלית צמר עם פסים שחורים', position: '50% 60%', credit: krakowTallit },
  'tallit-stripes': { alt: 'פסים שחורים וגדילים בשולי טלית צמר', credit: krakowTallit },
  'tallit-black': { alt: 'טלית תלויה עם פסים שחורים', credit: silesiaTallit },
  'tallit-blue': { alt: 'טלית תלויה עם פס כחול', credit: silesiaTallit },
  'tallit-row': { alt: 'טליתות עם פסים כחולים ושחורים', credit: { author: 'Nizzan Cohen', ...BY_4, source: commons('Keffiyehs_and_Tallits_in_Old_City_Jerusalem_04.jpg') } },
  'tallit-folded': { alt: 'טליתות תלויות ליד ארון ספרים', position: '20% 20%', credit: { author: 'Joe Mabel', ...BY_SA_3, source: commons('Seattle_-_Congregation_Shaarei_Tefilah_Lubavich_bookcase_02.jpg') } },
  'tzitzit-white': { alt: 'ציצית לבנה קשורה, מקרוב', credit: { author: 'DRosenbach', ...PD, source: commons('Tzitzis_Shot.JPG') } },
  'tzitzit-wool': { alt: 'ציצית בפינת בגד צמר כהה', credit: { author: 'Davidbena', ...BY_SA_3, source: commons('Talith_with_tassels_(tzitzit),_Rambam%27s_method.jpg') } },
  'tallit-katan': { alt: 'טלית קטן לבנה', credit: { author: 'Maor X', ...BY_SA_4, source: commons('Tallit_katan.jpg') } },
  'tzitzit-undershirt': { alt: 'גופיית ציצית על קולב', credit: { author: 'Maor X', ...BY_SA_4, source: commons('T-shirt_style_tallit_katan.jpg') } },
  'bag-velvet-burgundy': { alt: 'כיסוי קטיפה בורדו לטלית עם רקמת כסף', position: '65% 50%', credit: { author: 'Makaristos', ...PD, source: commons('Tallit-bag.jpg') } },
  'bag-velvet-blue': { alt: 'כיסוי קטיפה כחול עם רקמה', credit: { author: 'Effi B', ...BY_SA_3, source: commons('Tefilin%27s_bag.jpg') } },
  'bag-velvet-navy': { alt: 'כיסוי קטיפה כחול כהה עם רקמה', position: '45% 60%', credit: { author: 'כיכר השבת', ...PD, source: commons('%D7%AA%D7%99%D7%A7_%D7%9C%D7%AA%D7%A4%D7%99%D7%9C%D7%99%D7%9F.jpg') } },
  'leather-brown': { alt: 'מרקם עור חום מקרוב', position: '60% 10%', credit: { author: 'Athaniel', ...BY_SA_3, source: commons('Basane(Cuir).jpg') } },
  'leather-burgundy': { alt: 'יריעות עור בגוון בורדו', credit: { author: 'm0851', ...CC0, source: commons('A_bunch_of_magenta_leather.jpg') } },
  'books-silver': { alt: 'ספרי קודש בכריכות מתכת מעוטרות', position: '60% 50%', credit: { author: 'Chennaidl', ...BY_SA_4, source: commons('Books_from_Madras_Synagogue_(2).jpg') } },
  'books-shelf': { alt: 'סידורים על מדף', credit: { author: 'Daniel Ventura', ...BY_SA_4, source: commons('Itzkovitz_Synagogue_08.jpg') } },
  'books-cabinet': { alt: 'ארון ספרי קודש', credit: { author: 'Djampa', ...BY_SA_4, source: commons('Jerusalem_Kings_Hotel_synagogue_P1060364.JPG') } },
  'siddur-burgundy': { alt: 'סידור בכריכה בורדו עם הטבעה', credit: { author: 'Brian Jeffery Beggerly', ...BY_2, source: commons('A_Siddur.jpg') } },
  'siddur-black': { alt: 'סידור בכריכה כהה', credit: { author: 'Jukka Wallin', ...BY_SA_4, source: commons('The_Koren_Shalem_Siddur_(Ashkenazi_version).jpg') } },
  'siddur-ivory': { alt: 'מחזור בכריכה בהירה עם הטבעה', credit: machzorCredit },
  'embossed-cover': { alt: 'הטבעה על כריכת ספר, מקרוב', credit: machzorCredit },
  'machzor-title': { alt: 'שער של מחזור ישן', position: '50% 30%', credit: { author: 'Jacek Proszyk', ...CC0, source: commons('Siddur_Machsor.jpg') } },
  'embroidery-silver': { alt: 'רקמת חוטי כסף על קטיפה שחורה', credit: { author: 'Adamreinman', ...BY_SA_4, source: commons('EmbroideryTefillinbagJosephSherman.jpg') } },
  'atara-antique': { alt: 'עטרה עתיקה עשויה חוטי מתכת', credit: { author: 'אומן לא ידוע', ...PD, source: commons('Atarah_Tallit_Ornament_Shpanyer_Arbet_Zdu%C5%84ska_Wola_1921.jpg') } },
  crystals: { alt: 'אבני קריסטל משובצות על רקע כהה', position: '20% 50%', credit: crystalsCredit },
  'crystals-close': { alt: 'אבני קריסטל, מקרוב', position: '20% 30%', credit: crystalsCredit },
  'embroidery-machine': { alt: 'מכונת רקמה בעבודה', credit: { author: 'Kritzolina', ...BY_SA_4, source: commons('Stickmaschine_im_Tempor%C3%A4rhaus_in_Neu-Ulm_04.jpg') } },
  'kippot-table': { alt: 'כיפות קטיפה וסאטן בצבעים שונים', position: '45% 100%', credit: { author: 'Gerd Eichmann', ...BY_SA_4, source: commons('Safed-Abuhav-Synagoge-14-Kippot-2010-gje.jpg') } },
  'kippa-velvet': { alt: 'כיפת קטיפה עם שוליים מעוטרים', credit: { author: 'RDW MIC', ...PD, source: commons('Zielona_kipa_z_domu_Szymona_Klugera_w_O%C5%9Bwi%C4%99cimiu,_MZ-334-O_01.jpg') } },
  'kippot-knitted': { alt: 'כיפות סרוגות במגוון צבעים', position: '50% 30%', credit: { author: 'Marcin Monko', ...BY_2, source: commons('Marcin_Monko,_Kippot_Serugot_in_Jerusalem.jpg') } },
  'kippot-colors': { alt: 'כיפות סרוגות צבעוניות', position: '40% 30%', credit: { author: 'Maor X', ...BY_SA_4, source: commons('Knitted_kippot_(personal_collection).jpg') } },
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
