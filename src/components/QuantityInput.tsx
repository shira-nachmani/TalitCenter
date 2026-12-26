import { MAX_QUANTITY } from '../domain/cart';

interface Props {
  value: number;
  label: string;
  onChange(value: number): void;
}

export function QuantityInput({ value, label, onChange }: Props) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button type="button" aria-label="הפחתת כמות" disabled={value <= 1} onClick={() => onChange(value - 1)}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="הוספת כמות" disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
