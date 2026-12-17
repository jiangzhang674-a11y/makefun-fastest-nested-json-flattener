import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? process.env.INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? '/output';
const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));
if (inputName === undefined) throw new Error('No .in file in input directory');

const rows = JSON.parse(readFileSync(join(inputDir, inputName), 'utf8'));
const rowCount = rows.length;
const cellsByRow = new Array(rowCount);
const columnSet = new Set();

function collect(value, prefix, cells) {
  for (const key of Object.keys(value)) {
    const child = value[key];
    const name = prefix.length === 0 ? key : prefix + '.' + key;
    if (child !== null && typeof child === 'object' && !Array.isArray(child)) {
      collect(child, name, cells);
    } else {
      columnSet.add(name);
      cells[name] = child === null ? '' : typeof child === 'string' ? child : JSON.stringify(child);
    }
  }
}

for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
  const cells = Object.create(null);
  collect(rows[rowIndex], '', cells);
  cellsByRow[rowIndex] = cells;
}

const columns = Array.from(columnSet);
columns.sort();
const encode = (field) => {
  if (!/[",\r\n]/.test(field)) return field;
  return '"' + field.replaceAll('"', '""') + '"';
};
const lines = new Array(rowCount + 1);
lines[0] = columns.map(encode).join(',');
for (let rowIndex = 0; rowIndex < rowCount; rowIndex++) {
  const cells = cellsByRow[rowIndex];
  const fields = new Array(columns.length);
  for (let columnIndex = 0; columnIndex < columns.length; columnIndex++) {
    const field = cells[columns[columnIndex]];
    fields[columnIndex] = field === undefined ? '' : encode(field);
  }
  lines[rowIndex + 1] = fields.join(',');
}
writeFileSync(join(outputDir, inputName.slice(0, -3) + '.out'), lines.join('\n') + '\n');
