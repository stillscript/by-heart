import type { ToolId } from '../data/kitchen.ts';

const disc = (x: number, r: number) => `M${x - r} 32a${r} ${r} 0 10${2 * r} 0 ${r} ${r} 0 10-${2 * r} 0z`;

/** Line drawings on a 64-unit square, so an unfamiliar tool can be recognized in the drawer. */
const art: Record<ToolId, string> = {
  fryer: 'M7 10h50a3 3 0 013 3v40a3 3 0 01-3 3H7a3 3 0 01-3-3V13a3 3 0 013-3zM4 23h56M9 28h21v23H9zM34 28h21v23H34zM15 38h9M40 38h9M27 16.500h10',
  scale: 'M10 20h44l4 24a4 4 0 01-4 4H10a4 4 0 01-4-4zM16 20l2-5h28l2 5M22 33h20v8H22zM49 37h.1M15 37h.1',
  thermometer: 'M37 6h13a5 5 0 015 5v10a5 5 0 01-5 5H37a5 5 0 01-5-5V11a5 5 0 015-5zM37 12h13v8H37zM34 25L9 56l-1 1 1.500-1.500',
  bowl: 'M6 24h52c0 16-10 28-20 28H26C16 52 6 40 6 24zM24 52v4h16v-4',
  smallBowl: 'M14 28h36c0 11-7 19-14 19h-8c-7 0-14-8-14-19zM27 47v3h10v-3',
  board: 'M10 14h32a4 4 0 014 4v28a4 4 0 01-4 4H10a4 4 0 01-4-4V18a4 4 0 014-4zM46 26h9a3 3 0 013 3v6a3 3 0 01-3 3h-9M52 32h1M13 24h22M13 40h16',
  chefKnife: 'M4 40h35V24C24 24 10 31 4 40zM39 26h18a4 4 0 010 9l-18 1M45 30.500h.1M53 30.500h.1',
  tongs: 'M29 6h6v6h-6zM29 11L13 47M33 13L18 48M35 11l16 36M31 13l15 35M13 47c-4 4-3 10 2 11 1-3 3-6 3-10M51 47c4 4 3 10-2 11-1-3-3-6-3-10',
  spoons: 'M12 6a4 4 0 100 8 4 4 0 000-8zM15 13l27 17M14 14l15 27M12 14v27M49 26a8 8 0 100 16 8 8 0 000-16zM32 41a6 6 0 100 12 6 6 0 000-12zM12 41a4.500 4.500 0 100 9 4.500 4.500 0 000-9z',
  trivet: 'M32 8a24 24 0 100 48 24 24 0 000-48zM32 18a14 14 0 100 28 14 14 0 000-28zM32 28a4 4 0 100 8 4 4 0 000-8z',
  castIron: `${disc(24, 19)}${disc(24, 14)}M42.500 28H55a4 4 0 010 8H42.500M53 32h1`,
  stainless: `${disc(22, 18)}${disc(22, 14)}M39.500 29H59a2.500 2.500 0 010 6H39.500M36 29.500h.1M36 34.500h.1M57 32h1`,
  dutchOven: 'M10 28h44v20a6 6 0 01-6 6H16a6 6 0 01-6-6zM10 34H5v5h5M54 34h5v5h-5M8 28c0-7 10-11 24-11s24 4 24 11zM28 17v-5h8v5',
  nonstick: `${disc(22, 18)}${disc(22, 14)}M39.500 28H57a4 4 0 010 8H39.500M55 32h2`,
  aluminumPot: 'M10 14h44M12 14v38a3 3 0 003 3h34a3 3 0 003-3V14M12 22H6v8h6M52 22h6v8h-6',
  saucepan: 'M6 24h32v20a4 4 0 01-4 4H10a4 4 0 01-4-4zM38 28h21a2 2 0 010 5H38M4 24h36',
  zester: 'M25 4h14a2 2 0 012 2v34H23V6a2 2 0 012-2zM28 40v16a4 4 0 008 0V40M28 11h2M34 11h2M31 16h2M28 21h2M34 21h2M31 26h2M28 31h2M34 31h2',
  sheet: 'M12 18h40l8 26a3 3 0 01-3 4H7a3 3 0 01-3-4zM17 23h30l5 18H12z',
  mitts: 'M20 56V38C10 34 7 28 11 25s8 2 10 4V15c0-6 6-10 13-10s13 5 13 12v24l-2 15zM20 48h26',
  container: 'M6 22h52v6H6zM10 28l4 20a3 3 0 003 2h30a3 3 0 003-2l4-20M20 36h24',
  plate: 'M32 12c16 0 28 9 28 20s-12 20-28 20S4 43 4 32s12-20 28-20zM32 20c10 0 18 5 18 12s-8 12-18 12-18-5-18-12 8-12 18-12z',
  skillet: 'M5 32h36v8a7 7 0 01-7 7H12a7 7 0 01-7-7zM41 34h17a2.500 2.500 0 010 5H41M4 32c2-7 9-10 19-10s17 3 19 10M20 22v-4h6v4',
  enamelPot: 'M9 24h46M11 24v26a5 5 0 005 5h32a5 5 0 005-5V24M11 30H5v7h6M53 30h6v7h-6M10 24c1-7 10-10 22-10s21 3 22 10M28 14V9h8v5M20 33h.1M28 38h.1M37 32h.1M45 38h.1M21 45h.1M33 48h.1M43 46h.1',
  bakingDish: 'M10 18h44a4 4 0 014 4v2a4 4 0 01-4 4H10a4 4 0 01-4-4v-2a4 4 0 014-4zM9 28l3 17a4 4 0 004 3h32a4 4 0 004-3l3-17M17 34l2 8M23 34l.500 4',
  rack: 'M8 16h48v28H8zM16 16v28M24 16v28M32 16v28M40 16v28M48 16v28M8 30h48M12 44v5M52 44v5',
  woodenSpoon: 'M45 5c7-2 13 4 11 12-2 7-10 11-15 7s-3-17 4-19zM40 23L10 56a2.500 2.500 0 01-4-3L38 20',
  spatula: 'M38 8l14 5a3 3 0 012 4l-5 14a4 4 0 01-5 2l-9-3a3 3 0 01-2-4zM37 31L20 57a3 3 0 01-5-3l17-26',
  fishSpatula: 'M34 6l20 8-7 24-16-6zM39 13l-4 16M44 15l-4 17M49 17l-4 17M38 35L24 58a3 3 0 01-5-3l14-22',
  whisk: 'M30 40C16 32 14 6 32 5s16 27 2 35M32 5c-7 6-8 26-1 35M32 5c7 6 8 26 1 35M29 40h6v18a3 3 0 01-6 0z',
  slottedSpoon: 'M32 4c8 0 12 7 12 14s-5 13-12 13-12-6-12-13S24 4 32 4zM30 31v27a2 2 0 004 0V31M27 13v10M32 11v14M37 13v10',
  ladle: 'M8 38h30c0 11-7 18-15 18S8 49 8 38zM36 38L48 10a4 4 0 018 3',
  peeler: 'M20 8v14a12 12 0 0024 0V8M20 12h24M20 17h24M28 33v22a4 4 0 008 0V33',
  canOpener: 'M22 20L10 54a3 3 0 006 2l13-31M30 22l18 32a3 3 0 005-3L36 18M28 8a9 9 0 100 18 9 9 0 000-18zM28 15a2 2 0 100 4 2 2 0 000-4zM37 14l15-7a3 3 0 012 5l-15 7',
  shears: 'M27 34L42 4c3 6 2 12-1 17l-9 15M37 34L22 4c-3 6-2 12 1 17l9 15M24 34a10 10 0 100 20 9 9 0 008-13M40 34a10 10 0 110 20 9 9 0 01-8-13M32 30h.1',
  colander: 'M6 22h52M10 22c0 15 9 26 18 26h8c9 0 18-11 18-26M10 26H4v-4M54 26h6v-4M24 48v5h16v-5M22 29h.1M32 29h.1M42 29h.1M27 35h.1M37 35h.1M32 41h.1',
  foil: 'M6 28h44v18H6zM50 28l8-8v18l-8 8M6 28l8-8h44M12 46c0 7 5 6 10 8h28v-8M12 37h20',
  kettle: 'M18 18h24l5 32a4 4 0 01-4 4H17a4 4 0 01-4-4zM18 18c1-5 5-8 12-8s11 3 12 8M28 10V6h4v4M43 24h7c8 0 8 18 1 20h-5M17 25l-9-3 6 12',
};

/** Pans mostly differ by what they are made of, so the material is filled in. */
const material: Partial<Record<ToolId, { className: string; d: string }>> = {
  castIron: { className: 'iron', d: `${disc(24, 19)}M42 28H55a4 4 0 010 8H42z` },
  nonstick: { className: 'iron', d: disc(22, 14) },
  skillet: { className: 'iron', d: 'M5 32h36v8a7 7 0 01-7 7H12a7 7 0 01-7-7z' },
  enamelPot: { className: 'iron', d: 'M11 24h42v26a5 5 0 01-5 5H16a5 5 0 01-5-5z' },
  dutchOven: { className: 'enamel', d: 'M10 28h44v20a6 6 0 01-6 6H16a6 6 0 01-6-6zM8 28c0-7 10-11 24-11s24 4 24 11z' },
};

export const ToolPic = ({ id }: { id: ToolId }) => (
  <svg className="tool-pic" viewBox="0 0 64 64" aria-hidden="true">{material[id] && <path {...material[id]} />}<path d={art[id]} /></svg>
);
