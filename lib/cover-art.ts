const PALETTES: { from: string; to: string; tone: string }[] = [
  { from: '#A31635', to: '#5C0E20', tone: '#F5D9DE' },
  { from: '#E5A83B', to: '#8A5B12', tone: '#FDF1DC' },
  { from: '#1F4E5F', to: '#0E2530', tone: '#D7E8EE' },
  { from: '#3E2A6E', to: '#1C1233', tone: '#DFD7F2' },
  { from: '#0E4D3A', to: '#06251C', tone: '#CFEBE0' },
  { from: '#B4432A', to: '#5C1F12', tone: '#F8DFD6' },
  { from: '#24537A', to: '#102639', tone: '#D6E5F2' },
  { from: '#6E3B12', to: '#2E1705', tone: '#F0DECE' },
  { from: '#7A1440', to: '#3A0820', tone: '#F4D7E3' },
  { from: '#2F6B2F', to: '#123012', tone: '#DAEEDA' },
  { from: '#8A4A8A', to: '#3A1E3A', tone: '#EDDCF0' },
  { from: '#B08A1E', to: '#4A3A08', tone: '#F5EAC8' },
];

function hashString(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/**
 * Returns a deterministic inline-SVG data URL used as generated cover art,
 * so every card and hero has rich, on-brand artwork with zero external requests.
 */
export function coverArt(seed: string, label: string, variant: 'album' | 'poster' | 'hero' = 'album'): string {
  const h = hashString(seed);
  const p = PALETTES[h % PALETTES.length];
  const w = variant === 'hero' ? 1600 : variant === 'poster' ? 600 : 600;
  const ht = variant === 'hero' ? 900 : variant === 'poster' ? 880 : 600;
  const gid = `g${h % 100000}`;

  const shapes: string[] = [];
  const shapeCount = 4 + (h % 4);
  for (let i = 0; i < shapeCount; i++) {
    const s = hashString(seed + i);
    const x = (s % 100) / 100 * w;
    const y = ((s >> 7) % 100) / 100 * ht;
    const r = 40 + ((s >> 3) % (variant === 'hero' ? 260 : 160));
    const op = 0.08 + ((s >> 11) % 18) / 100;
    const isCircle = s % 2 === 0;
    if (isCircle) {
      shapes.push(`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" fill="${p.tone}" opacity="${op.toFixed(2)}"/>`);
    } else {
      const rot = (s >> 5) % 90;
      shapes.push(`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${r * 2}" height="${r * 2}" rx="${r / 3}" transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})" fill="${p.tone}" opacity="${op.toFixed(2)}"/>`);
    }
  }

  const initials = label
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  const fontSize = variant === 'hero' ? 200 : variant === 'poster' ? 96 : 110;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${ht}" viewBox="0 0 ${w} ${ht}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${p.from}"/><stop offset="100%" stop-color="${p.to}"/></linearGradient><radialGradient id="${gid}r" cx="30%" cy="20%" r="80%"><stop offset="0%" stop-color="rgba(255,255,255,0.14)"/><stop offset="100%" stop-color="rgba(0,0,0,0)"/></radialGradient></defs><rect width="${w}" height="${ht}" fill="url(#${gid})"/><rect width="${w}" height="${ht}" fill="url(#${gid}r)"/>${shapes.join('')}<text x="50%" y="${variant === 'hero' ? '56%' : '50%'}" text-anchor="middle" dominant-baseline="middle" font-family="Manrope, Inter, system-ui, sans-serif" font-weight="800" font-size="${fontSize}" fill="rgba(255,255,255,0.92)" letter-spacing="${variant === 'hero' ? '-6' : '-3'}">${initials}</text></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function paletteFor(seed: string): { from: string; to: string; tone: string } {
  return PALETTES[hashString(seed) % PALETTES.length];
}
