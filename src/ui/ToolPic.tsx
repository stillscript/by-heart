import type { ToolId } from '../data/kitchen.ts';

/** Line drawings on a 64-unit square, so an unfamiliar tool can be recognized in the drawer. */
const art: Partial<Record<ToolId, string>> = {
  fryer: 'M7 10h50a3 3 0 013 3v40a3 3 0 01-3 3H7a3 3 0 01-3-3V13a3 3 0 013-3zM4 23h56M9 28h21v23H9zM34 28h21v23H34zM15 38h9M40 38h9M27 16.500h10',
  scale: 'M10 20h44l4 24a4 4 0 01-4 4H10a4 4 0 01-4-4zM16 20l2-5h28l2 5M22 33h20v8H22zM49 37h.1M15 37h.1',
  thermometer: 'M37 6h13a5 5 0 015 5v10a5 5 0 01-5 5H37a5 5 0 01-5-5V11a5 5 0 015-5zM37 12h13v8H37zM34 25L9 56l-1 1 1.500-1.500',
  bowl: 'M6 24h52c0 16-10 28-20 28H26C16 52 6 40 6 24zM24 52v4h16v-4',
  smallBowl: 'M14 28h36c0 11-7 19-14 19h-8c-7 0-14-8-14-19zM27 47v3h10v-3',
  board: 'M10 14h32a4 4 0 014 4v28a4 4 0 01-4 4H10a4 4 0 01-4-4V18a4 4 0 014-4zM46 26h9a3 3 0 013 3v6a3 3 0 01-3 3h-9M52 32h1M13 24h22M13 40h16',
  chefKnife: 'M4 40h35V24C24 24 10 31 4 40zM39 26h18a4 4 0 010 9l-18 1M45 30.500h.1M53 30.500h.1',
  tongs: 'M29 6h6v6h-6zM29 11L13 47M33 13L18 48M35 11l16 36M31 13l15 35M13 47c-4 4-3 10 2 11 1-3 3-6 3-10M51 47c4 4 3 10-2 11-1-3-3-6-3-10',
  spoons: 'M12 12a5 5 0 1010 0 5 5 0 10-10 0zM21 16l16 9M19 18l12 19M15 18l1 25M37 25a7 6 30 1012 7 7 6 30 10-12-7zM29 41a6 5 60 108 8 6 5 60 10-8-8zM12 47a4.500 5 0 109 0 4.500 5 0 10-9 0z',
  trivet: 'M32 8a24 24 0 100 48 24 24 0 000-48zM32 18a14 14 0 100 28 14 14 0 000-28zM32 28a4 4 0 100 8 4 4 0 000-8z',
  zester: 'M25 4h14a2 2 0 012 2v34H23V6a2 2 0 012-2zM28 40v16a4 4 0 008 0V40M28 11h2M34 11h2M31 16h2M28 21h2M34 21h2M31 26h2M28 31h2M34 31h2',
  sheet: 'M12 18h40l8 26a3 3 0 01-3 4H7a3 3 0 01-3-4zM17 23h30l5 18H12z',
  mitts: 'M20 56V38C10 34 7 28 11 25s8 2 10 4V15c0-6 6-10 13-10s13 5 13 12v24l-2 15zM20 48h26',
  container: 'M6 22h52v6H6zM10 28l4 20a3 3 0 003 2h30a3 3 0 003-2l4-20M20 36h24',
  plate: 'M32 12c16 0 28 9 28 20s-12 20-28 20S4 43 4 32s12-20 28-20zM32 20c10 0 18 5 18 12s-8 12-18 12-18-5-18-12 8-12 18-12z',
};

export const ToolPic = ({ id }: { id: ToolId }) => (
  <svg className="tool-pic" viewBox="0 0 64 64" aria-hidden="true"><path d={art[id]} /></svg>
);
