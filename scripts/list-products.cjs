const http = require('http');

http.get('http://127.0.0.1:3000/api/products?limit=100&depth=2', (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    const data = JSON.parse(body);
    console.log('Total Products:', data.totalDocs);
    data.docs.sort((a, b) => a.id - b.id).forEach((p, i) => {
      const type = p.productType?.name || 'N/A';
      const cat = p.categories?.map(c => c.name).join(', ') || 'N/A';
      console.log(`[${i+1}] ID: ${p.id} | ${p.title} (${p.slug})`);
      console.log(`    Type: ${type} | Cat: ${cat}`);
      console.log(`    Desc: ${p.shortDescription}`);
    });
  });
});
