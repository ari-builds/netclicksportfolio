// Give each client route its own index.html so GitHub Pages serves 200, not 404 (SEO).
import fs from 'node:fs';
const routes = ['lead-gen-outreach','ads-content','websites-apps','ai-automation'];
const html = fs.readFileSync('dist/index.html','utf8');
for (const r of routes) { 
  fs.mkdirSync(`dist/${r}`,{recursive:true}); 
  fs.writeFileSync(`dist/${r}/index.html`, html); 
}
console.log('SPA routes written:', routes.join(', '));
