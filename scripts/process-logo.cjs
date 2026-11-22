const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function processLogo() {
  console.log('=== Processing Dania Logo ===');
  const inputPath = 'C:/Users/hp/Downloads/dania logo.jpg';
  
  if (!fs.existsSync(inputPath)) {
    throw new Error('Input logo file not found at: ' + inputPath);
  }

  // Ensure public directories exist
  fs.mkdirSync('public/images', { recursive: true });

  const { data, info } = await sharp(inputPath)
    .raw()
    .toBuffer({ resolveWithObject: true });

  const width = info.width;
  const height = info.height;
  const rgba = Buffer.alloc(width * height * 4);

  // Background removal algorithm:
  // Palette is white, so we must ONLY remove the outer background white!
  // Flood-fill or edge-aware background removal:
  // Let's do a connected component flood fill from the borders (x=0, y=0, etc.)
  const isBg = new Uint8Array(width * height);
  const queue = [];

  function isWhite(x, y) {
    const idx = (y * width + x) * 3;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    return r > 230 && g > 230 && b > 230;
  }

  // Seed border pixels
  for (let x = 0; x < width; x++) {
    if (isWhite(x, 0)) { isBg[0 * width + x] = 1; queue.push([x, 0]); }
    if (isWhite(x, height - 1)) { isBg[(height - 1) * width + x] = 1; queue.push([x, height - 1]); }
  }
  for (let y = 0; y < height; y++) {
    if (isWhite(0, y) && !isBg[y * width + 0]) { isBg[y * width + 0] = 1; queue.push([0, y]); }
    if (isWhite(width - 1, y) && !isBg[y * width + (width - 1)]) { isBg[y * width + (width - 1)] = 1; queue.push([width - 1, y]); }
  }

  // BFS Flood Fill to ONLY remove background white (preserving the white palette in center!)
  let head = 0;
  while (head < queue.length) {
    const [cx, cy] = queue[head++];
    const neighbors = [
      [cx + 1, cy], [cx - 1, cy],
      [cx, cy + 1], [cx, cy - 1]
    ];
    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nidx = ny * width + nx;
        if (!isBg[nidx] && isWhite(nx, ny)) {
          isBg[nidx] = 1;
          queue.push([nx, ny]);
        }
      }
    }
  }

  // Build RGBA buffer with smooth anti-aliased edges
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const srcIdx = idx * 3;
      const dstIdx = idx * 4;

      const r = data[srcIdx];
      const g = data[srcIdx + 1];
      const b = data[srcIdx + 2];

      rgba[dstIdx] = r;
      rgba[dstIdx + 1] = g;
      rgba[dstIdx + 2] = b;

      if (isBg[idx]) {
        // Measure distance to closest non-bg pixel for soft edge anti-aliasing
        let hasNonBgNeighbor = false;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height && !isBg[ny * width + nx]) {
              hasNonBgNeighbor = true;
              break;
            }
          }
          if (hasNonBgNeighbor) break;
        }

        if (hasNonBgNeighbor) {
          const whiteness = Math.min(r, g, b);
          rgba[dstIdx + 3] = Math.max(0, Math.min(255, 255 - whiteness));
        } else {
          rgba[dstIdx + 3] = 0; // Transparent background
        }
      } else {
        rgba[dstIdx + 3] = 255; // Opaque artwork & palette
      }
    }
  }

  // Save 600x600 high-res transparent PNG
  const highResBuffer = await sharp(rgba, { raw: { width, height, channels: 4 } })
    .resize(600, 600, {
      kernel: 'lanczos3',
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png()
    .toBuffer();

  const outPngPath = 'public/images/dania-logo.png';
  fs.writeFileSync(outPngPath, highResBuffer);
  console.log('Saved high-res transparent PNG:', outPngPath, 'size:', highResBuffer.length);

  // Generate ultra-high quality SVG file
  const base64Png = highResBuffer.toString('base64');
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 600 600" width="100%" height="100%">
  <title>Dania's Paintbrush Logo</title>
  <defs>
    <!-- Crisp rendering enhancement -->
    <filter id="crisp-art" x="-5%" y="-5%" width="110%" height="110%">
      <feColorMatrix type="matrix" values="
        1.02 0 0 0 0
        0 1.02 0 0 0
        0 0 1.02 0 0
        0 0 0 1 0" />
    </filter>
  </defs>
  <!-- High resolution transparent artwork -->
  <image
    href="data:image/png;base64,${base64Png}"
    x="0"
    y="0"
    width="600"
    height="600"
    filter="url(#crisp-art)"
    preserveAspectRatio="xMidYMid meet"
  />
</svg>`;

  const outSvgPath = 'public/images/dania-logo.svg';
  fs.writeFileSync(outSvgPath, svgContent);
  console.log('Saved high quality SVG:', outSvgPath, 'length:', svgContent.length);

  // Also create a horizontal lockup SVG for header: [Logo Icon] + [Dania's Paintbrush text]
  const horizontalSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 420 100" width="100%" height="100%">
  <title>Dania's Paintbrush Horizontal Logo</title>
  <!-- Logo Icon on Left -->
  <g transform="translate(0, 0)">
    <image
      href="data:image/png;base64,${base64Png}"
      x="0"
      y="-10"
      width="120"
      height="120"
      preserveAspectRatio="xMidYMid meet"
    />
  </g>
  <!-- Brand Typography -->
  <g transform="translate(115, 48)">
    <text font-family="'Playfair Display', Georgia, serif" font-size="28" font-weight="400" letter-spacing="0.1em" fill="#1C1917">
      DANIA'S PAINT BRUSH
    </text>
    <text y="20" font-family="'Montserrat', system-ui, sans-serif" font-size="9" font-weight="600" letter-spacing="0.3em" fill="#B89658">
      ARTISANAL STUDIO
    </text>
  </g>
</svg>`;

  const outHorizontalSvgPath = 'public/images/dania-logo-horizontal.svg';
  fs.writeFileSync(outHorizontalSvgPath, horizontalSvg);
  console.log('Saved horizontal SVG lockup:', outHorizontalSvgPath);

  console.log('=== Logo Conversion Successfully Completed! ===');
}

processLogo().catch((err) => {
  console.error('Error processing logo:', err);
  process.exit(1);
});
