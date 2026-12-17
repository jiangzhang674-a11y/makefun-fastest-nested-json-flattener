import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || process.env.INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';
const inputFile = readdirSync(inputDir).find((file) => file.endsWith('.in'));
if (!inputFile) throw new Error('No .in file in input directory');

const rows = JSON.parse(readFileSync(join(inputDir, inputFile), 'utf8'));
const flat = new Array(rows.length);
const columnSet = new Set();

function visit(object, path, cells) {
  for (const key of Object.keys(object)) {
    const value = object[key];
    const name = path ? path + '.' + key : key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      visit(value, name, cells);
    } else {
      columnSet.add(name);
      cells[name] = value === null ? '' : typeof value === 'string' ? value : JSON.stringify(value);
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const cells = Object.create(null);
  visit(rows[i], '', cells);
  flat[i] = cells;
}

const columns = [...columnSet].sort();
function encode(value) {
  if (value.indexOf(',') === -1 && value.indexOf('"') === -1 && value.indexOf('\n') === -1 && value.indexOf('\r') === -1) return value;
  return '"' + value.replaceAll('"', '""') + '"';
}

const output = new Array(rows.length + 1);
output[0] = columns.map(encode).join(',');
for (let r = 0; r < rows.length; r++) {
  const cells = flat[r];
  const fields = new Array(columns.length);
  for (let c = 0; c < columns.length; c++) {
    const value = cells[columns[c]];
    fields[c] = value === undefined ? '' : encode(value);
  }
  output[r + 1] = fields.join(',');
}
writeFileSync(join(outputDir, inputFile.slice(0, -3) + '.out'), output.join('\n') + '\n');