import { useEffect, useState } from 'react';
import { migrate, save, saved, type Saved } from './store.ts';

/** Your own photos, kept in the phone's database under this app's name. */
const open = () => new Promise<IDBDatabase>((yes, no) => {
  const r = indexedDB.open('byheart-photos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('photos');
  r.onsuccess = () => yes(r.result);
  r.onerror = () => no(r.error);
});
async function run<T>(mode: IDBTransactionMode, use: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((yes, no) => {
    const t = db.transaction('photos', mode);
    const r = use(t.objectStore('photos'));
    t.oncomplete = () => (db.close(), yes(r.result));
    t.onerror = t.onabort = () => (db.close(), no(t.error));
  });
}
const get = (id: string) => run<Blob | undefined>('readonly', s => s.get(id));

/** Shrinks a photo to what the screen can show, so hundreds fit. */
export async function keepPhoto(id: string, file: Blob) {
  const img = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [img.width * k, img.height * k];
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  const small = await new Promise<Blob | null>(done => canvas.toBlob(done, 'image/jpeg', 0.82));
  if (!small) throw new Error('This photo could not be read.');
  await run('readwrite', s => s.put(small, id));
}

export function useOwnPhoto(id?: string, version = 0) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    let made: string | undefined;
    let over = false;
    setUrl(undefined);
    if (id) get(id).then(b => { if (b && !over) setUrl(made = URL.createObjectURL(b)); }, () => {});
    return () => {
      over = true;
      if (made) URL.revokeObjectURL(made);
    };
  }, [id, version]);
  return url;
}

const text = (b: Blob) => new Promise<string>((yes, no) => { const r = new FileReader(); r.onload = () => yes(r.result as string); r.onerror = () => no(r.error); r.readAsDataURL(b); });

/** Everything in one file: plans, notes, settings and photos. */
export async function backup() {
  const photos: Record<string, string> = {};
  for (const c of saved().cooked) if (c.photo) { const b = await get(c.id); if (b) photos[c.id] = await text(b); }
  const day = new Date().toLocaleDateString('sv');
  return new File([JSON.stringify({ app: 'byheart', data: saved(), photos })], `by-heart-${day}.json`, { type: 'application/json' });
}

/** Reads a backup fully before replacing anything. */
export async function restore(file: Blob) {
  const { app, data, photos } = JSON.parse(await file.text()) as { app: string; data: Saved; photos: Record<string, string> };
  if (app !== 'byheart' || !Array.isArray(data?.cooked)) throw new Error('This is not a By Heart backup.');
  const next = migrate(data);
  const blobs = await Promise.all(Object.entries(photos ?? {}).map(async ([id, url]) => [id, await (await fetch(url)).blob()] as const));
  for (const [id, b] of blobs) await run('readwrite', s => s.put(b, id));
  save({ ...next, cooking: null });
}
