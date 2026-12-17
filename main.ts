import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? process.env.INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));
if (inputName === undefined) throw new Error('No .in file in input directory');

const rows = JSON.parse(readFileSync(join(inputDir, inputName), 'utf8'));
const flatRows = new Array(rows.length);
const columns = new Set();

function flatten(value, prefix, cells) {
  for (const key of Object.keys(value)) {
    const name = prefix === '' ? key : prefix + '.' + key;
    const cell = value[key];
    if (cell !== null && typeof cell === 'object' && !Array.isArray(cell)) {
      flatten(cell, name, cells);
      continue;
    }
    columns.add(name);
    cells[name] = cell === null ? '' : typeof cell === 'string' ? cell : JSON.stringify(cell);
  }
}

for (let i = 0; i < rows.length; i++) {
  const cells = Object.create(null);
  flatten(rows[i], '', cells);
  flatRows[i] = cells;
}

const names = Array.from(columns).sort();
function csv(field) {
  if (field.indexOf(',') < 0 && field.indexOf('"') < 0 && field.indexOf('\n') < 0 && field.indexOf('\r') < 0) return field;
  return '"' + field.replaceAll('"', '""') + '"';
}

const lines = new Array(flatRows.length + 1);
lines[0] = names.map(csv).join(',');
for (let r = 0; r < flatRows.length; r++) {
  const cells = flatRows[r];
  const fields = new Array(names.length);
  for (let c = 0; c < names.length; c++) {
    const value = cells[names[c]];
    fields[c] = value === undefined ? '' : csv(value);
  }
  lines[r + 1] = fields.join(',');
}
writeFileSync(join(outputDir, inputName.slice(0, -3) + '.out'), lines.join('\n') + '\n', { encoding: 'utf8', mode: 0o644 });