import type { ArtKind, ArtTone, ChoiceGroup, Product } from '../domain/types';
import { groups } from './categories';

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
  images: [ArtKind, ArtTone][], extra: Extra = {},
): Product {
  return {
    id, categoryId, name, price: shekels * 100,
    description: `תיאור לדוגמה עבור "${name}". התיאור המלא, החומרים והמידות יתקבלו מבעל החנות.`,
    images: images.map(([art, tone]) => ({ type: 'art', art, tone })),
    available: extra.available ?? true,
    attributes: extra.attributes ?? {},
    options: extra.options ?? [],
  };
}

export const demoProducts: Product[] = [
  make('tallitot', 'tallit-classic', 'טלית צמר קלאסית', 420, [['tallit', 'black'], ['tallit', 'white']], {
    attributes: { brand: ['brand-a'] }, options: [only(groups.stripes, 'black', 'white'), tallitSize],
  }),
  make('tallitot', 'tallit-light', 'טלית צמר קלה', 480, [['tallit', 'blue'], ['tallit', 'black']], {
    attributes: { brand: ['brand-a'] }, options: [only(groups.stripes, 'black', 'blue'), tallitSize],
  }),
  make('tallitot', 'tallit-silver', 'טלית צמר בפסי כסף', 560, [['tallit', 'silver']], {
    attributes: { brand: ['brand-b'], stripes: ['silver'] }, options: [tallitSize],
  }),
  make('tallitot', 'tallit-white', 'טלית צמר לבן על לבן', 530, [['tallit', 'white']], {
    attributes: { brand: ['brand-b'], stripes: ['white'] }, options: [tallitSize], available: false,
  }),

  make('tallit-bags', 'bag-leather', 'כיסוי עור לטלית', 380, [['bag', 'black'], ['bag', 'navy']], {
    attributes: { type: ['leather'] }, options: [bagColor],
  }),
  make('tallit-bags', 'bag-velvet', 'כיסוי קטיפה לטלית', 160, [['bag', 'navy']], {
    attributes: { type: ['velvet'] }, options: [bagColor],
  }),
  make('tallit-bags', 'bag-faux', 'כיסוי דמוי עור לטלית', 190, [['bag', 'black']], {
    attributes: { type: ['faux-leather'] }, options: [bagColor],
  }),
  make('tallit-bags', 'bag-velvet-wide', 'כיסוי קטיפה רחב', 210, [['bag', 'burgundy']], {
    attributes: { type: ['velvet'] },
  }),

  make('books', 'machzor-set', 'סט מחזורים', 450, [['book', 'navy'], ['book', 'burgundy']], {
    attributes: { type: ['machzor'] }, options: [bookColor],
  }),
  make('books', 'siddur-leather', 'סידור בכריכת עור', 220, [['book', 'burgundy'], ['book', 'black']], {
    attributes: { type: ['leather-siddur'] }, options: [bookColor],
  }),
  make('books', 'siddur-leather-pocket', 'סידור עור בגודל כיס', 140, [['book', 'black']], {
    attributes: { type: ['leather-siddur'] },
  }),
  make('books', 'siddur-simchonim', 'סידור שמחונים', 45, [['book', 'blue']], {
    attributes: { type: ['simchonim'] },
  }),

  make('tallit-katan', 'katan-wool', 'טלית קטן מצמר', 120, [['tallit-katan', 'black']], {
    attributes: { type: ['wool'] }, options: [katanSize],
  }),
  make('tallit-katan', 'katan-regular', 'טלית קטן רגיל', 65, [['tallit-katan', 'white']], {
    attributes: { type: ['regular'] }, options: [katanSize],
  }),
  make('tallit-katan', 'katan-undershirt', 'גופיית ציצית', 55, [['undershirt', 'white']], {
    attributes: { type: ['undershirt'] }, options: [katanSize],
  }),

  make('atarot', 'atara-swarovski', 'עטרה סברובסקי מקורי', 690, [['atara', 'navy']], {
    attributes: { type: ['swarovski'] }, options: [ataraColor],
  }),
  make('atarot', 'atara-velvet', 'עטרת קטיפה', 130, [['atara', 'black']], {
    attributes: { type: ['velvet'] },
  }),
  make('atarot', 'atara-crystal', 'עטרה קריסטל', 290, [['atara', 'silver']], {
    attributes: { type: ['crystal'] }, options: [ataraColor],
  }),

  make('custom', 'embroidery-bag', 'רקמה על כיסוי טלית', 90, [['emblem', 'navy']], {
    options: [groups.customSize, groups.customColor],
  }),
  make('custom', 'embossing-leather', 'הטבעה על עור', 75, [['emblem', 'black']], {
    options: [groups.customSize, only(groups.customColor, 'silver', 'white')],
  }),
  make('custom', 'embossing-book', 'הטבעה על כריכת ספר', 40, [['emblem', 'burgundy']], {
    attributes: { size: ['small'] }, options: [only(groups.customColor, 'silver', 'white')],
  }),

  make('kippot', 'kippa-velvet', 'כיפת קטיפה', 45, [['kippa', 'black']], {
    attributes: { type: ['velvet'] }, options: [kippaSize],
  }),
  make('kippot', 'kippa-cotton', 'כיפת כותנה', 30, [['kippa', 'white'], ['kippa', 'navy']], {
    attributes: { type: ['cotton'] }, options: [choice('color', 'צבע', ['לבן', 'כחול כהה']), kippaSize],
  }),
  make('kippot', 'kippa-kids', 'כיפה לילדים', 25, [['kippa', 'blue']], {
    attributes: { type: ['kids'] },
  }),
  make('kippot', 'kippa-kids-velvet', 'כיפת קטיפה לילדים', 35, [['kippa', 'navy']], {
    attributes: { type: ['kids', 'velvet'] }, available: false,
  }),
];
