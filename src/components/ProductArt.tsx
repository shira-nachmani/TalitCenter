import type { ArtKind, ArtTone, ProductImage } from '../domain/types';

const tones: Record<ArtTone, { main: string; dark: string; accent: string }> = {
  white: { main: '#FFFFFF', dark: '#CDD3E0', accent: '#B7B7C1' },
  black: { main: '#23262F', dark: '#0F1117', accent: '#DEDCDF' },
  navy: { main: '#1B2E5E', dark: '#0C1A3E', accent: '#DEDCDF' },
  blue: { main: '#2F66BD', dark: '#1C458A', accent: '#E8EEFB' },
  silver: { main: '#A9ADBA', dark: '#7F8494', accent: '#FFFFFF' },
  burgundy: { main: '#63203A', dark: '#421325', accent: '#DEDCDF' },
};

const EDGE = '#C3C9D6';

function Fringe({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#9AA2B5" strokeWidth="1.6" fill="none" strokeLinecap="round">
      <path d={`M${x} ${y}v12`} strokeWidth="3" />
      <path d={`M${x} ${y + 12}c-5 8-5 14-6 22M${x} ${y + 12}c-2 8-1 15-2 23M${x} ${y + 12}c2 8 1 15 2 23M${x} ${y + 12}c5 8 5 14 6 22`} />
    </g>
  );
}

function Ornament({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={color} strokeWidth="1.6" fill="none">
      <path d="M0-22 22 0 0 22-22 0Z" />
      <path d="M0-13 13 0 0 13-13 0Z" />
      <circle r="3.5" fill={color} />
      <path d="M-22 0c-10-8-16-4-18 0 2 4 8 8 18 0M22 0c10-8 16-4 18 0-2 4-8 8-18 0" />
    </g>
  );
}

function Drawing({ art, tone }: { art: ArtKind; tone: ArtTone }) {
  const { main, dark, accent } = tones[tone];
  switch (art) {
    case 'tallit': {
      const stripe = tone === 'white' ? '#E3E7EF' : main;
      return (
        <>
          <path d="M42 48h116v104H42z" fill="#EEF1F6" stroke={EDGE} />
          <path d="M36 42h116v104H36z" fill="#FFF" stroke={EDGE} />
          <g fill={stripe}>
            <path d="M46 42h5v104h-5zM55 42h14v104H55zM73 42h5v104h-5zM128 42h4v104h-4zM136 42h9v104h-9z" />
          </g>
          <path d="M36 94h116" stroke={EDGE} strokeDasharray="3 3" />
          <Fringe x={40} y={146} />
          <Fringe x={148} y={146} />
        </>
      );
    }
    case 'bag':
      return (
        <>
          <rect x="34" y="48" width="132" height="108" rx="8" fill={dark} />
          <rect x="34" y="44" width="132" height="108" rx="8" fill={main} />
          <path d="M42 60h116" stroke={accent} strokeWidth="2.5" strokeDasharray="3 2" />
          <rect x="146" y="56" width="6" height="16" rx="2" fill={accent} />
          <rect x="44" y="70" width="112" height="72" rx="4" fill="none" stroke={accent} strokeOpacity=".5" />
          <Ornament x={100} y={106} color={accent} />
        </>
      );
    case 'book':
      return (
        <>
          <path d="M58 158h92l8-8V40l-8 6z" fill="#F4F5F9" stroke={EDGE} />
          <path d="M150 52v98M153 49v98M156 46v98" stroke={EDGE} />
          <rect x="46" y="38" width="104" height="120" rx="4" fill={main} />
          <rect x="46" y="38" width="13" height="120" rx="4" fill={dark} />
          <rect x="68" y="48" width="73" height="100" rx="2" fill="none" stroke={accent} strokeWidth="2" />
          <rect x="73" y="53" width="63" height="90" rx="2" fill="none" stroke={accent} strokeOpacity=".6" />
          <Ornament x={104.5} y={98} color={accent} scale={0.72} />
        </>
      );
    case 'tallit-katan': {
      const stripe = tone === 'white' ? '#DDE2EC' : main;
      return (
        <>
          <path d="M52 34h32c2 20 30 20 32 0h32v116H52z" fill="#FFF" stroke={EDGE} strokeWidth="1.5" />
          <path d="M84 34c2 20 30 20 32 0" fill="none" stroke={stripe} strokeWidth="3" />
          <path d="M100 49v26" stroke={EDGE} strokeWidth="2" />
          <path d="M60 34h4v116h-4zM68 34h8v116h-8zM124 34h8v116h-8zM136 34h4v116h-4z" fill={stripe} />
          <Fringe x={57} y={150} />
          <Fringe x={143} y={150} />
        </>
      );
    }
    case 'undershirt':
      return (
        <>
          <path d="M66 32h12c4 24 40 24 44 0h12c0 24 6 34 16 40v78H50V72c10-6 16-16 16-40Z" fill="#FFF" stroke={EDGE} strokeWidth="1.5" />
          <path d="M58 142h84" stroke={EDGE} strokeDasharray="3 3" />
          <Fringe x={55} y={150} />
          <Fringe x={145} y={150} />
        </>
      );
    case 'atara':
      return (
        <>
          <path d="M22 58h156v92H22z" fill="#FFF" stroke={EDGE} />
          <rect x="22" y="72" width="156" height="50" fill={main} />
          <path d="M22 77h156M22 117h156" stroke={accent} strokeWidth="2" />
          {[44, 72, 100, 128, 156].map((x) => (
            <g key={x} fill={accent}>
              <path d={`M${x} 84 ${x + 11} 97 ${x} 110 ${x - 11} 97Z`} fillOpacity=".35" stroke={accent} />
              <circle cx={x} cy="97" r="3.5" />
              <circle cx={x + 14} cy="87" r="2" />
              <circle cx={x + 14} cy="107" r="2" />
            </g>
          ))}
        </>
      );
    case 'emblem':
      return (
        <>
          <rect x="30" y="40" width="112" height="120" rx="6" fill={main} />
          <rect x="38" y="48" width="96" height="104" rx="3" fill="none" stroke={accent} strokeOpacity=".5" strokeDasharray="5 3" />
          <Ornament x={86} y={88} color={accent} />
          <path d="M56 128h60M66 138h40" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <rect x="150" y="78" width="26" height="5" rx="2" fill={dark} />
          <rect x="153" y="83" width="20" height="32" fill="#A9ADBA" />
          <path d="M153 90h20M153 97h20M153 104h20M153 111h20" stroke="#FFF" />
          <rect x="150" y="115" width="26" height="5" rx="2" fill={dark} />
        </>
      );
    case 'kippa':
      return (
        <>
          <ellipse cx="100" cy="140" rx="74" ry="14" fill="#CDD3E0" />
          <path d="M28 134c0-54 32-82 72-82s72 28 72 82c-40 14-104 14-144 0Z" fill={main} stroke={tone === 'white' ? EDGE : dark} />
          <path d="M100 52c-26 22-38 52-40 90M100 52c26 22 38 52 40 90M100 52v92" fill="none" stroke={dark} strokeWidth="1.5" />
          <path d="M28 134c40 14 104 14 144 0v-9c-40 14-104 14-144 0Z" fill={dark} />
          <circle cx="100" cy="52" r="4" fill={dark} />
        </>
      );
  }
}

/** תמונה אמיתית מוצגת כמות שהיא; איור זמני מקבל סימון קבוע. */
export function ProductArt({ image, label, eager = false }: { image: ProductImage; label: string; eager?: boolean }) {
  if (image.type === 'photo') {
    return <img className="art" src={image.src} alt={image.alt} loading={eager ? 'eager' : 'lazy'} />;
  }
  return (
    <span className="art">
      <svg viewBox="0 0 200 200" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}>
        <rect width="200" height="200" fill="#E9ECF3" />
        <Drawing art={image.art} tone={image.tone} />
      </svg>
      <span className="art-badge">תמונה לדוגמה</span>
    </span>
  );
}
