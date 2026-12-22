const fs = require('fs');
const path = require('path');

const EXTS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.bmp', '.svg',
  '.mp4', '.webm', '.mov', '.m4v', '.ogg', '.ogv'
]);

const root = __dirname;
const results = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (EXTS.has(path.extname(entry.name).toLowerCase())) {
      const rel = path.relative(root, full).split(path.sep).join('/');
      results.push('./' + rel);
    }
  }
}

walk(root);
results.sort();
fs.writeFileSync(path.join(root, 'media.json'), JSON.stringify(results, null, 2));
console.log(`Generated media.json with ${results.length} files.`);