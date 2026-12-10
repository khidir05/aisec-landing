import fs from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';

const inputPath = path.resolve('assets/css/input.css');
const outputPath = path.resolve('assets/css/styles.css');

const css = await fs.readFile(inputPath, 'utf8');
const result = await postcss([tailwindcss({ optimize: { minify: true } })]).process(css, {
  from: inputPath,
  to: outputPath,
});

await fs.writeFile(outputPath, result.css, 'utf8');
console.log(`Built ${outputPath} (${result.css.length} bytes)`);
