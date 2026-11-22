const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/hp/Downloads/dania photos';
const files = fs.readdirSync(dir);
console.log('Total files:', files.length);

const summary = files.map((f, i) => {
  const stat = fs.statSync(path.join(dir, f));
  const ext = path.extname(f).toLowerCase();
  return { id: i + 1, name: f, ext, size: stat.size };
});

const byExt = {};
summary.forEach(s => {
  byExt[s.ext] = (byExt[s.ext] || 0) + 1;
});
console.log('Extensions:', byExt);

summary.forEach(s => {
  console.log(`[${s.id}] (${s.ext.toUpperCase()}, ${Math.round(s.size/1024)}KB) -> ${s.name}`);
});
