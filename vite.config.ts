import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Writes sw.js with the list of every built file and a version that changes when any of them does. */
const offline: Plugin = {
  name: 'offline',
  apply: 'build',
  closeBundle() {
    const files = readdirSync('dist', { recursive: true, withFileTypes: true })
      .filter(f => f.isFile() && f.name !== 'sw.js')
      .map(f => `${f.parentPath}/${f.name}`)
      .sort();
    const source = readFileSync('src/sw.js', 'utf8');
    const hash = createHash('sha256').update(source);
    for (const f of files) hash.update(f).update(readFileSync(f));
    const list = files.map(f => f.replace(/^dist\//, './').replace('./index.html', './'));
    writeFileSync('dist/sw.js', source.replace("byheart-VERSION'", `byheart-${hash.digest('hex').slice(0, 10)}'`).replace('FILES = []', `FILES = ${JSON.stringify(list)}`));
  },
};

export default defineConfig({ base: '/by-heart/', plugins: [react(), offline] });
