/** כל הסכומים במערכת הם באגורות, כמספר שלם. */
export type Agorot = number;

export interface Choice {
  id: string;
  label: string;
}

/** קבוצת ערכים לסינון או לבחירה, למשל "צבע פסים". נתון, לא קוד. */
export interface ChoiceGroup {
  id: string;
  label: string;
  values: Choice[];
}

export type ArtKind =
  | 'tallit' | 'bag' | 'book' | 'tallit-katan' | 'undershirt' | 'atara' | 'emblem' | 'kippa';
export type ArtTone = 'white' | 'black' | 'navy' | 'blue' | 'silver' | 'burgundy';

/** איור זמני, או תמונה אמיתית מתוך תיקיית public. */
export type ProductImage =
  | { type: 'art'; art: ArtKind; tone: ArtTone }
  | { type: 'photo'; src: string; alt: string };

export interface Category {
  id: string;
  name: string;
  image: ProductImage;
  filters: ChoiceGroup[];
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: Agorot;
  images: ProductImage[];
  available: boolean;
  /** מאפיינים קבועים של המוצר, לסינון: מזהה קבוצה אל מזהי ערכים. */
  attributes: Record<string, string[]>;
  /** אפשרויות שהלקוח חייב לבחור. */
  options: ChoiceGroup[];
}

export type SelectedOptions = Record<string, string>;

/** זה כל מה שנשמר בדפדפן. בלי מחירים ובלי פרטי לקוח. */
export interface CartLine {
  productId: string;
  options: SelectedOptions;
  quantity: number;
}

export interface ShippingRate {
  locality: string;
  price: Agorot;
}
