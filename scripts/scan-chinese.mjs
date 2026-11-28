import {execFileSync} from 'node:child_process';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';
import {TEXT_EXTENSIONS, walk} from './project-files.mjs';

const isText = file => TEXT_EXTENSIONS.has(path.extname(file)) ||
  ['LICENSE', '.gitignore', '.gitattributes'].includes(path.basename(file));
const ignored = ['.git', 'node_modules', 'dist'];
let roots = process.argv.slice(2);
if (!roots.length) {
  try {
    roots = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
      {encoding: 'utf8'}).split('\0').filter(Boolean);
  } catch {
    roots = ['.'];
  }
}

function containsHan(text) {
  const char = (digits, base) => {
    const value = Number.parseInt(digits, base);
    return value <= 0x10ffff ? String.fromCodePoint(value) : '';
  };
  const decoded = text
    .replace(/\\u(?:\{([a-f\d]{1,6})\}|([a-f\d]{4}))/gi, (_, a, b) => char(a || b, 16))
    .replace(/&#(?:x([a-f\d]+)|(\d+));/gi, (_, hex, decimal) => char(hex || decimal, hex ? 16 : 10))
    .replace(/(?:%[a-f\d]{2})+/gi, part => {
      try { return decodeURIComponent(part); } catch { return part; }
    });
  return /\p{Script=Han}/u.test(decoded);
}

const matches = new Set();
const files = new Set();
for (const root of roots) {
  const info = await stat(root).catch(error => {
    if (error.code !== 'ENOENT') throw error;
  });
  if (!info) continue;
  if (info.isDirectory()) {
    for (const file of await walk(root, {skipDirectories: ignored})) files.add(file);
  } else files.add(root);
}
for (const file of files) {
  if (containsHan(file) || (isText(file) && containsHan(await readFile(file, 'utf8')))) matches.add(file);
}
console.log('Files containing Han characters: ' + matches.size);
for (const file of matches) console.error(file);
if (matches.size) process.exitCode = 1;
