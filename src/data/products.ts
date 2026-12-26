import type { ChoiceGroup, Product } from '../domain/types';
import { groups } from './categories';
import { photo, type ImageId } from './images';

/** קטלוג דוגמה בלבד: השמות, התיאורים והמחירים אינם של מוצרים אמיתיים. */

function choice(id: string, label: string, values: string[]): ChoiceGroup {
  return { id, label, values: values.map((v) => ({ id: v, label: v })) };
}
function only(group: ChoiceGroup, ...ids: string[]): ChoiceGroup {
  return { ...group, values: group.values.filter((v) => ids.includes(v.id)) };
}

const tallitSize = choice('size', 'גודל', ['50', '60', '70', '80']);
const katanSize = choice('size', 'גודל', ['S', 'M', 'L', 'XL']);
const bagColor = choice('color', 'צבע', ['שחור', 'כחול כהה']);
const bookColor = choice('color', 'צבע הכריכה', ['שחור', 'כחול כהה', 'בורדו']);
const ataraColor = choice('color', 'צבע', ['כסף', 'לבן']);
const kippaSize = choice('size', 'מידה', ['קטן', 'בינוני', 'גדול']);

interface Extra {
  attributes?: Record<string, string[]>;
  options?: ChoiceGroup[];
  available?: boolean;
}

function make(
  categoryId: string, id: string, name: string, shekels: number,
  images: ImageId[], extra: Extra = {},
): Product {
  return {
    id, categoryId, name, price: shekels * 100,
    description: `תיאור לדוגמה עבור "${name}". התיאור המלא, החומרים והמידות יתקבלו מבעל החנות.`,
    images: images.map(photo),
    available: extra.available ?? true,
    attributes: extra.attributes ?? {},
    options: extra.options ?? [],
  };
}

export const demoProducts: Product[] = [
  make('tallitot', 'tallit-classic', 'טלית צמר קלאסית', 420, ['tallit-draped', 'tallit-stripes'], {
    attributes: { brand: ['brand-a'] }, options: [only(groups.stripes, 'black', 'white'), tallitSize],
  }),
  make('tallitot', 'tallit-light', 'טלית צמר קלה', 480, ['tallit-blue', 'tallit-row'], {
    attributes: { brand: ['brand-a'] }, options: [only(groups.stripes, 'black', 'blue'), tallitSize],
  }),
  make('tallitot', 'tallit-silver', 'טלית צמר בפסי כסף', 560, ['tallit-black', 'tallit-row'], {
    attributes: { brand: ['brand-b'], stripes: ['silver'] }, options: [tallitSize],
  }),
  make('tallitot', 'tallit-white', 'טלית צמר לבן על לבן', 530, ['tzitzit-white', 'tallit-folded'], {
    attributes: { brand: ['brand-b'], stripes: ['white'] }, options: [tallitSize], available: false,
  }),

  make('tallit-bags', 'bag-leather', 'כיסוי עור לטלית', 380, ['leather-brown'], {
    attributes: { type: ['leather'] }, options: [bagColor],
  }),
  make('tallit-bags', 'bag-velvet', 'כיסוי קטיפה לטלית', 160, ['bag-velvet-blue', 'bag-velvet-navy'], {
    attributes: { type: ['velvet'] }, options: [bagColor],
  }),
  make('tallit-bags', 'bag-faux', 'כיסוי דמוי עור לטלית', 190, ['leather-burgundy'], {
    attributes: { type: ['faux-leather'] }, options: [bagColor],
  }),
  make('tallit-bags', 'bag-velvet-wide', 'כיסוי קטיפה רחב', 210, ['bag-velvet-burgundy'], {
    attributes: { type: ['velvet'] },
  }),

  make('books', 'machzor-set', 'סט מחזורים', 450, ['siddur-ivory', 'machzor-title'], {
    attributes: { type: ['machzor'] }, options: [bookColor],
  }),
  make('books', 'siddur-leather', 'סידור בכריכת עור', 220, ['siddur-black', 'books-silver'], {
    attributes: { type: ['leather-siddur'] }, options: [bookColor],
  }),
  make('books', 'siddur-leather-pocket', 'סידור עור בגודל כיס', 140, ['siddur-burgundy'], {
    attributes: { type: ['leather-siddur'] },
  }),
  make('books', 'siddur-simchonim', 'סידור שמחונים', 45, ['books-shelf', 'books-cabinet'], {
    attributes: { type: ['simchonim'] },
  }),

  make('tallit-katan', 'katan-wool', 'טלית קטן מצמר', 120, ['tzitzit-wool', 'tzitzit-white'], {
    attributes: { type: ['wool'] }, options: [katanSize],
  }),
  make('tallit-katan', 'katan-regular', 'טלית קטן רגיל', 65, ['tallit-katan'], {
    attributes: { type: ['regular'] }, options: [katanSize],
  }),
  make('tallit-katan', 'katan-undershirt', 'גופיית ציצית', 55, ['tzitzit-undershirt'], {
    attributes: { type: ['undershirt'] }, options: [katanSize],
  }),

  make('atarot', 'atara-swarovski', 'עטרה סברובסקי מקורי', 690, ['crystals'], {
    attributes: { type: ['swarovski'] }, options: [ataraColor],
  }),
  make('atarot', 'atara-velvet', 'עטרת קטיפה', 130, ['embroidery-silver', 'atara-antique'], {
    attributes: { type: ['velvet'] },
  }),
  make('atarot', 'atara-crystal', 'עטרה קריסטל', 290, ['crystals-close'], {
    attributes: { type: ['crystal'] }, options: [ataraColor],
  }),

  make('custom', 'embroidery-bag', 'רקמה על כיסוי טלית', 90, ['embroidery-machine', 'bag-velvet-burgundy'], {
    options: [groups.customSize, groups.customColor],
  }),
  make('custom', 'embossing-leather', 'הטבעה על עור', 75, ['leather-burgundy', 'leather-brown'], {
    options: [groups.customSize, only(groups.customColor, 'silver', 'white')],
  }),
  make('custom', 'embossing-book', 'הטבעה על כריכת ספר', 40, ['embossed-cover'], {
    attributes: { size: ['small'] }, options: [only(groups.customColor, 'silver', 'white')],
  }),

  make('kippot', 'kippa-velvet', 'כיפת קטיפה', 45, ['kippa-velvet', 'kippot-table'], {
    attributes: { type: ['velvet'] }, options: [kippaSize],
  }),
  make('kippot', 'kippa-cotton', 'כיפת כותנה', 30, ['kippot-knitted'], {
    attributes: { type: ['cotton'] }, options: [choice('color', 'צבע', ['לבן', 'כחול כהה']), kippaSize],
  }),
  make('kippot', 'kippa-kids', 'כיפה לילדים', 25, ['kippot-colors'], {
    attributes: { type: ['kids'] },
  }),
  make('kippot', 'kippa-kids-velvet', 'כיפת קטיפה לילדים', 35, ['kippot-table'], {
    attributes: { type: ['kids', 'velvet'] }, available: false,
  }),
];
