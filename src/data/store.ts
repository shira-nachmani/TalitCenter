/** מוצג במקום פרט שטרם נמסר. אין להמציא ערכים. */
export const PENDING = 'יושלם בהמשך';

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export const branches: Branch[] = [
  { id: 'bnei-brak', name: 'סניף בני ברק', address: 'הרב שך 8, בני ברק', phone: '03-6167090' },
  { id: 'jerusalem-19', name: 'סניף ירושלים', address: 'מלכי ישראל 19, ירושלים', phone: '02-5023828' },
  { id: 'jerusalem-31', name: 'סניף ירושלים', address: 'מלכי ישראל 31, ירושלים', phone: '02-5003011' },
];
