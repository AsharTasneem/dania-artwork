async function verifySearchAndHeader() {
  console.log('=== Verifying Search and Clean Header ===');

  // 1. Test live search API
  const searchQueries = ['sunflower', 'rose', 'canvas', 'mini'];
  for (const q of searchQueries) {
    try {
      const res = await fetch(`http://127.0.0.1:3000/api/search?q=${encodeURIComponent(q)}`, {
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) {
        console.error(`Search API status: ${res.status} for query "${q}"`);
        continue;
      }
      const data = await res.json();
      console.log(`Live Search API for "${q}": found ${data.total} products`);
      data.products.slice(0, 3).forEach(p => {
        console.log(`  - ${p.title} | ${p.category || p.productType || 'Handmade'} | Rs. ${p.price}`);
      });
    } catch (err) {
      console.error(`Error querying /api/search?q=${q}:`, err.message);
    }
  }

  // 2. Test live rendered header HTML
  try {
    const res = await fetch('http://127.0.0.1:3000', {
      signal: AbortSignal.timeout(20000),
    });
    const html = await res.text();
    const headerMatch = html.match(/<header[\s\S]*?<\/header>/);

    if (headerMatch) {
      const headerHtml = headerMatch[0];
      console.log('\n=== Header Content Verification ===');
      console.log('Contains "FAQ":', headerHtml.includes('>FAQ<') || headerHtml.includes('href="/faq"'));
      console.log('Contains "CONTACT":', headerHtml.includes('>CONTACT<') || headerHtml.includes('href="/contact"'));
      console.log('Contains live search input (HeaderSearch):', headerHtml.includes('placeholder="Search products..."') || headerHtml.includes('aria-label="Search all products"'));
      console.log('Contains "MY CART":', headerHtml.includes('MY CART'));
      console.log('Contains upscaled logo:', headerHtml.includes('Edited_1795361810250.png'));
      console.log('Contains "DANIA\'S PAINT BRUSH":', headerHtml.includes("DANIA&#x27;S PAINT BRUSH") || headerHtml.includes("DANIA'S PAINT BRUSH"));
      console.log('\n--- Rendered Header Snippet ---');
      console.log(headerHtml.substring(0, 600));
    }
  } catch (err) {
    console.error('Error fetching homepage:', err.message);
  }
}

verifySearchAndHeader();
