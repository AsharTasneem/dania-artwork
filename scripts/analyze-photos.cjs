const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const srcDir = 'C:/Users/hp/Downloads/dania photos';
const destDir = 'd:/dania-artwork-website/.temp_inspect';

async function inspectAll() {
  fs.mkdirSync(destDir, { recursive: true });
  const files = fs.readdirSync(srcDir);

  const results = [];
  let imgIndex = 0;

  for (let i = 0; i < files.length; i++) {
    const filename = files[i];
    const fullPath = path.join(srcDir, filename);
    const ext = path.extname(filename).toLowerCase();
    const stat = fs.statSync(fullPath);

    if (ext === '.mp4') {
      results.push({
        id: i + 1,
        type: 'video',
        originalFile: filename,
        ext,
        sizeKB: Math.round(stat.size / 1024),
      });
      continue;
    }

    imgIndex++;
    const shortName = `photo_${String(imgIndex).padStart(2, '0')}.jpg`;
    const destPath = path.join(destDir, shortName);
    fs.copyFileSync(fullPath, destPath);

    const meta = await sharp(destPath).metadata();
    
    // Sample stats (dominant color approximation)
    const { data } = await sharp(destPath)
      .resize(10, 10, { fit: 'cover' })
      .raw()
      .toBuffer({ resolveWithObject: true });

    let rTotal = 0, gTotal = 0, bTotal = 0;
    for (let p = 0; p < 100; p++) {
      rTotal += data[p * 3];
      gTotal += data[p * 3 + 1];
      bTotal += data[p * 3 + 2];
    }
    const avgR = Math.round(rTotal / 100);
    const avgG = Math.round(gTotal / 100);
    const avgB = Math.round(bTotal / 100);

    results.push({
      id: i + 1,
      type: 'image',
      photoNum: imgIndex,
      shortName,
      originalFile: filename,
      width: meta.width,
      height: meta.height,
      aspectRatio: (meta.width / meta.height).toFixed(2),
      sizeKB: Math.round(stat.size / 1024),
      avgRGB: `rgb(${avgR},${avgG},${avgB})`,
    });
  }

  fs.writeFileSync('scripts/photos-catalog.json', JSON.stringify(results, null, 2));
  console.log(`Analyzed ${results.length} files (${imgIndex} images copied to .temp_inspect)`);
}

inspectAll().catch(console.error);
