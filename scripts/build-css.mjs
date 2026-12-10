import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';

const inputPath = path.resolve('assets/css/input.css');
const outputPath = path.resolve('assets/css/styles.css');
const mainJsPath = path.resolve('assets/js/main.js');

const css = await fs.readFile(inputPath, 'utf8');
const result = await postcss([tailwindcss({ optimize: { minify: true } })]).process(css, {
  from: inputPath,
  to: outputPath,
});

await fs.writeFile(outputPath, result.css, 'utf8');

const shortHash = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
const cssHash = shortHash(result.css);
const jsHash = shortHash(await fs.readFile(mainJsPath));
const footerPartial = await fs.readFile(path.resolve('partials/footer.html'), 'utf8');
const footerPattern = /\s*<!-- UNIFIED_FOOTER_START -->[\s\S]*?<!-- UNIFIED_FOOTER_END -->/;

const entries = await fs.readdir('.', { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
  const htmlPath = path.resolve(entry.name);
  const raw = await fs.readFile(htmlPath, 'utf8');
  let updated = raw
    .replace(/\/assets\/css\/styles\.css(?:\?v=[a-f0-9]+)?/g, `/assets/css/styles.css?v=${cssHash}`)
    .replace(/\/assets\/js\/main\.js(?:\?v=[a-f0-9]+)?/g, `/assets/js/main.js?v=${jsHash}`);
  if (footerPattern.test(updated)) {
    updated = updated.replace(footerPattern, `\n${footerPartial}`);
  }
  if (updated !== raw) {
    await fs.writeFile(htmlPath, updated, 'utf8');
  }
}

console.log(`Built ${outputPath} (${result.css.length} bytes, css?v=${cssHash}, js?v=${jsHash})`);
