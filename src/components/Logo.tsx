import { logoSrc } from '../config';

export function Logo() {
  if (logoSrc) return <img className="logo-image" src={logoSrc} alt="טלית סנטר" />;
  return <span className="logo-text">טלית סנטר</span>;
}
