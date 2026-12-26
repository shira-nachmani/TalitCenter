export interface CheckoutDetails {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  street: string;
  houseNumber: string;
  apartment: string;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutDetails, string>>;

export const emptyDetails: CheckoutDetails = {
  fullName: '', phone: '', email: '', city: '', street: '', houseNumber: '', apartment: '',
};

export function validateDetails(d: CheckoutDetails): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (d.fullName.trim().length < 2) errors.fullName = 'יש למלא שם מלא';
  const phone = d.phone.replace(/[\s()-]/g, '').replace(/^\+972/, '0');
  if (!/^0\d{8,9}$/.test(phone)) errors.phone = 'יש למלא מספר טלפון תקין, למשל 050-0000000';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) {
    errors.email = 'יש למלא כתובת דוא"ל תקינה, למשל name@example.com';
  }
  if (!d.city.trim()) errors.city = 'יש לבחור יישוב';
  if (!d.street.trim()) errors.street = 'יש למלא רחוב';
  if (!d.houseNumber.trim()) errors.houseNumber = 'יש למלא מספר בית';
  return errors;
}
