import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const [directory, gameFile, target, mode] = process.argv.slice(2);
if (!directory || !gameFile || !target || (mode !== undefined && mode !== '--filtrato')) {
  console.error('Uso: node genera_export_sintetico.mjs <sorgenti> <gara-sintetica.json> <output.xlsx> [--filtrato]');
  process.exit(2);
}
const context = vm.createContext({ TextEncoder });
for (const name of ['sequence.js', 'match.js', 'tactical.js', 'statistics.js', 'engine.js']) {
  const filename = path.resolve(directory, name);
  vm.runInContext(readFileSync(filename, 'utf8'), context, { filename });
}
context.inputJson = readFileSync(gameFile, 'utf8');
context.filters = mode === '--filtrato' ? { sets: [1], players: ['1'] } : {};
const bytes = vm.runInContext('VSPExport.workbook(VSPExport.build(JSON.parse(inputJson), filters))', context);
writeFileSync(target, bytes);
