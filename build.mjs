// Сборка проекта: компиляция + упаковка в один автономный файл.
// Плагин (esbuild) фиксирует целевую платформу Node.js 18 и
// включает в итоговый артефакт все зависимости (winston, zod).
import { build } from 'esbuild';
import { readFileSync, chmodSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const outfile = 'dist/gradebook.cjs';

const result = await build({
  entryPoints: ['src/index.js'],
  outfile,
  bundle: true,            // вкладываем все зависимости внутрь файла
  platform: 'node',
  target: 'node18',        // жёстко фиксируем версию целевой платформы
  format: 'cjs',
  minify: false,
  sourcemap: false,
  legalComments: 'none',
  banner: { js: '#!/usr/bin/env node' },
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  metafile: true,
  logLevel: 'info',
});

try { chmodSync(outfile, 0o755); } catch { /* на Windows права не нужны */ }

const inputs = Object.keys(result.metafile.inputs).length;
console.log(`[build] ${pkg.name}@${pkg.version} -> ${outfile} (модулей в бандле: ${inputs}, target: node18)`);
