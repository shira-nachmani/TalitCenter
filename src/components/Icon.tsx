const paths = {
  bag: 'M6 8h12l1 12H5L6 8Zm3 0V6a3 3 0 0 1 6 0v2',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6 6 18',
  forward: 'M19 12H5m6-6-6 6 6 6',
  down: 'm6 9 6 6 6-6',
  check: 'm5 12 5 5 9-10',
  play: 'M8 5l11 7-11 7Z',
  pause: 'M9 6v12M15 6v12',
  trash: 'M5 7h14M10 7V5h4v2m-7 0 1 12h8l1-12',
};

/** סמלי פעולה בלבד (סל, תפריט, חץ). */
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className={`icon icon-${name}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
