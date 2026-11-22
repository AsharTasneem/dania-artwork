const sharp = require('sharp');
const fs = require('fs');

async function main() {
  const src = 'C:/Users/hp/Downloads/dania logo/Edited_1795361810250.png';
  const meta = await sharp(src).metadata();
  console.log('Original Logo:', meta);

  if (!fs.existsSync('.temp_inspect')) {
    fs.mkdirSync('.temp_inspect', { recursive: true });
  }

  // Create a resized preview for visual inspection
  await sharp(src)
    .resize({ width: 800, fit: 'inside' })
    .toFile('.temp_inspect/new_logo_preview.png');

  console.log('Preview written to .temp_inspect/new_logo_preview.png');
}

main().catch(console.error);
