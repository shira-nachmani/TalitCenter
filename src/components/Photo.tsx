import { useState } from 'react';
import type { ProductImage } from '../domain/types';

interface Props {
  image: ProductImage | undefined;
  /** תמונה שחוזרת על טקסט סמוך: מוסתרת מקוראי מסך. */
  decorative?: boolean;
  eager?: boolean;
  /** סימון שהצילום אינו של המוצר עצמו. */
  tagged?: boolean;
}

/** צילום בחיתוך cover. כשהקובץ חסר מוצגת הודעת טקסט, בלי איור. */
export function Photo({ image, decorative = false, eager = false, tagged = false }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const available = image && image.src !== failedSrc;
  return (
    <span className="photo">
      {available ? (
        <img
          src={image.src} alt={decorative ? '' : image.alt} style={{ objectPosition: image.position }}
          loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined}
          onError={() => setFailedSrc(image.src)}
        />
      ) : (
        <span className="photo-fallback">הצילום יתווסף בקרוב</span>
      )}
      {tagged && available && <span className="photo-tag">להמחשה</span>}
    </span>
  );
}
