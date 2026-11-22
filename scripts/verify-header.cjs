async function verify() {
  try {
    const res = await fetch('http://localhost:3000');
    const html = await res.text();
    console.log('--- Live Server Header Check ---');
    console.log('HTTP Status:', res.status);
    console.log('Contains upscaled logo file:', html.includes('Edited_1795361810250.png'));
    console.log('Contains "DANIA\'S PAINT BRUSH":', html.includes("DANIA'S PAINT BRUSH"));
    console.log('Contains "ARTISANAL STUDIO":', html.includes('ARTISANAL STUDIO'));
    console.log('Contains "FAQ":', html.includes('FAQ'));
    console.log('Contains "CONTACT":', html.includes('CONTACT'));
    console.log('Contains "MY CART":', html.includes('MY CART'));
    
    const headerMatch = html.match(/<header[\s\S]*?<\/header>/);
    if (headerMatch) {
      console.log('\n--- Full Rendered Header HTML ---');
      console.log(headerMatch[0]);
    } else {
      console.log('Header tag not found in HTML response');
    }
  } catch (err) {
    console.error('Fetch error:', err.message);
  }
}

verify();
