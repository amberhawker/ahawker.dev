export const GARDEN_KEY = 'ahawker-garden-v1';
export const MAX_FLOWERS = 30;
export const flowerColors = ['#d86c4f', '#f4c95d', '#fffaf0', '#e89b97', '#91aeb0'] as const;
export interface Flower { x: number; y: number; color: number; size: number; }
export interface Garden { flowers: Flower[]; night: boolean; }

export function readGarden(raw: string | null): Garden {
  const empty = { flowers: [], night: false };
  if (!raw) return empty;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return empty;
    const data = value as Partial<Garden>;
    const flowers = Array.isArray(data.flowers) ? data.flowers.filter((f): f is Flower =>
      !!f && typeof f === 'object' &&
      Number.isFinite(f.x) && f.x >= 30 && f.x <= 490 &&
      Number.isFinite(f.y) && f.y >= 200 && f.y <= 465 &&
      Number.isInteger(f.color) && f.color >= 0 && f.color < flowerColors.length &&
      Number.isFinite(f.size) && f.size >= 0.5 && f.size <= 1.1
    ).slice(-MAX_FLOWERS) : [];
    return { flowers, night: data.night === true };
  } catch { return empty; }
}

export function addFlower(garden: Garden, x: number, y: number, random = Math.random): Garden {
  const flower = {
    x: Math.max(30, Math.min(490, x)), y: Math.max(200, Math.min(465, y)),
    color: Math.floor(random() * flowerColors.length), size: 0.5 + random() * 0.6,
  };
  return { ...garden, flowers: [...garden.flowers, flower].slice(-MAX_FLOWERS) };
}

/** Only validated local numbers and fixed palette values are interpolated. */
export function flowerSVG(f: Flower): string {
  const color = flowerColors[f.color];
  const petals = Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-21" rx="10" ry="20" transform="rotate(${i * 45})" fill="${color}"/>`).join('');
  return `<g class="garden-flower" transform="translate(${f.x} ${f.y}) scale(${f.size})"><g class="flower-bloom"><path d="M0 0Q-12 52 0 112" fill="none" stroke="#41684d" stroke-width="5" stroke-linecap="round"/><path d="M-3 65Q-42 61-34 36Q-5 35-3 65M-3 88Q32 89 32 62Q5 58-3 88" fill="#62845c"/>${petals}<circle r="14" fill="#70552f"/><circle cx="-4" cy="-2" r="2" fill="#f7d981"/><circle cx="4" cy="3" r="2" fill="#f7d981"/></g></g>`;
}
