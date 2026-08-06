const fs = require('fs');
const path = require('path');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const PAGES_DIR = path.join(PUBLIC_DIR, 'pages');
const CSS_DIR = path.join(PUBLIC_DIR, 'css');
const IMAGES_DIR = path.join(PUBLIC_DIR, 'images');
[PAGES_DIR, CSS_DIR, IMAGES_DIR].forEach(dir => { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); });

async function buildSite(products) {
  console.log('=== Starting Site Build ===');
  generateSitemap(products);
  generateRobots();
  generateCSS();
  generatePlaceholderImage();
  generateLegalPages();
  console.log('=== Site Build Complete ===');
}

function generateSitemap(products) {
  const now = new Date().toISOString();
  const urls = [];
  urls.push('<url><loc>https://yoursite.com/</loc><lastmod>' + now + '</lastmod><priority>1.0</priority></url>');
  products.PRODUCT_DATABASE.forEach(p => {
    const slug = p.name.replace(/[^\\u4e00-\\u9fa5a-zA-Z0-9]/g, '-').toLowerCase();
    urls.push('<url><loc>https://yoursite.com/pages/' + slug + '.html</loc><lastmod>' + now + '</lastmod><priority>0.8</priority></url>');
  });
  ['tech', 'home', 'beauty', 'fitness'].forEach(cat => {
    urls.push('<url><loc>https://yoursite.com/pages/' + cat + '-comparison.html</loc><lastmod>' + now + '</lastmod><priority>0.7</priority></url>');
  });
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>';
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap, 'utf-8');
  console.log('  [OK] sitemap.xml generated');
}

function generateRobots() {
  const robots = 'User-agent: *\nAllow: /\nSitemap: https://yoursite.com/sitemap.xml\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: Bingbot\nAllow: /';
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robots, 'utf-8');
  console.log('  [OK] robots.txt generated');
}

function generateCSS() {
  const css = '/* Affiliate Site CSS */\n:root { --primary: #667eea; --accent: #ff6b6b; --warning: #ffc107; --text: #333; --bg: #f8f9fa; --white: #fff; --shadow: 0 2px 10px rgba(0,0,0,0.05); --radius: 12px; --radius-sm: 8px; }\n* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.8; color: var(--text); background: var(--bg); }\n.container { max-width: 900px; margin: 0 auto; padding: 20px; }\n.header { background: linear-gradient(135deg, var(--primary) 0%, #764ba2 100%); color: var(--white); padding: 40px 20px; text-align: center; }\n.header h1 { font-size: 2.2em; margin-bottom: 10px; }\n.category-tag { display: inline-block; background: rgba(255,255,255,0.2); padding: 5px 15px; border-radius: 20px; }\n.content { background: var(--white); margin: 20px auto; padding: 40px; border-radius: var(--radius); box-shadow: var(--shadow); }\n.product-image { width: 100%; max-width: 400px; height: 300px; object-fit: cover; border-radius: var(--radius-sm); margin: 20px 0; }\n.price-box { background: #fff3cd; border-left: 4px solid var(--warning); padding: 20px; margin: 20px 0; border-radius: var(--radius-sm); }\n.price { font-size: 2em; color: #d35400; font-weight: bold; }\n.rating { color: var(--warning); font-size: 1.2em; margin: 10px 0; }\n.cta-button { display: block; width: 100%; padding: 18px; background: linear-gradient(135deg, var(--accent), #ee5a24); color: var(--white); text-align: center; text-decoration: none; border-radius: var(--radius-sm); font-size: 1.2em; font-weight: bold; margin: 20px 0; transition: all 0.2s; }\n.cta-button:hover { transform: translateY(-2px); box-shadow: 0 5px 20px rgba(238,90,36,0.3); }\n.pros-cons { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 30px 0; }\n.pros { background: #d4edda; border-left: 4px solid #28a745; padding: 20px; border-radius: var(--radius-sm); }\n.cons { background: #f8d7da; border-left: 4px solid #dc3545; padding: 20px; border-radius: var(--radius-sm); }\n.pros h3, .cons h3 { margin-bottom: 15px; }\n.features { background: #e7f3ff; padding: 20px; border-radius: var(--radius-sm); margin: 20px 0; }\n.features h3 { margin-bottom: 15px; }\n.features ul { list-style: none; padding-left: 0; }\n.features li { padding: 8px 0; border-bottom: 1px solid #bee5eb; }\n.disclaimer { background: var(--bg); padding: 15px; border-radius: var(--radius-sm); font-size: 0.85em; color: #666; margin-top: 30px; text-align: center; }\n.footer { text-align: center; padding: 40px 20px; color: #666; }\n.footer a { color: var(--primary); }\ntable { width: 100%; border-collapse: collapse; margin: 20px 0; }\nth, td { padding: 15px; text-align: left; border-bottom: 1px solid #dee2e6; }\nth { background: var(--bg); font-weight: 600; }\ntr:hover { background: var(--bg); }\n.buy-btn { display: inline-block; padding: 8px 20px; background: var(--accent); color: var(--white); text-decoration: none; border-radius: 5px; }\n.rank-badge { display: inline-block; width: 30px; height: 30px; background: var(--warning); color: #333; border-radius: 50%; text-align: center; line-height: 30px; font-weight: bold; margin-right: 10px; }\n.category-grid { display: flex; flex-wrap: wrap; gap: 15px; }\n.category-link { display: inline-block; padding: 12px 24px; background: var(--white); border-radius: var(--radius-sm); text-decoration: none; color: var(--primary); font-weight: 600; box-shadow: var(--shadow); }\n.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }\n.product-card { background: var(--white); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); }\n.product-card:hover { transform: translateY(-5px); }\n.product-card a { display: block; padding: 20px; text-decoration: none; color: #333; }\n.product-card img { width: 100%; height: 180px; object-fit: cover; }\n.product-card h3 { font-size: 1em; margin: 10px 0; }\n.product-card .price { font-size: 1.3em; }\n.about { background: var(--white); padding: 30px; border-radius: var(--radius); margin: 30px 0; }\n.about p { color: #666; }\n@media (max-width: 600px) { .pros-cons { grid-template-columns: 1fr; } .content { padding: 20px; } .product-grid { grid-template-columns: 1fr; } .header h1 { font-size: 1.5em; } }';
  fs.writeFileSync(path.join(CSS_DIR, 'main.css'), css, 'utf-8');
  console.log('  [OK] CSS generated');
}

function generatePlaceholderImage() {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f0f0f0"/><rect x="150" y="80" width="100" height="100" rx="10" fill="#ddd"/><circle cx="200" cy="130" r="20" fill="#ccc"/><text x="200" y="220" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#999">Product Image</text></svg>';
  fs.writeFileSync(path.join(IMAGES_DIR, 'placeholder.svg'), svg, 'utf-8');
  console.log('  [OK] Placeholder image generated');
}

function generateLegalPages() {
  const privacy = '<!DOCTYPE html><html lang="zh-TW"><head><meta charset="UTF-8"><title>Privacy Policy</title></head><body><h1>Privacy Policy</h1><p><a href="/">Home</a></p></body></html>';
  fs.writeFileSync(path.join(PUBLIC_DIR, 'privacy.html'), privacy, 'utf-8');
  const disclaimer = '<!DOCTYPE html><html lang="zh-TW"><head><meta charset="UTF-8"><title>Disclaimer</title></head><body><h1>Disclaimer</h1><p><a href="/">Home</a></p></body></html>';
  fs.writeFileSync(path.join(PUBLIC_DIR, 'disclaimer.html'), disclaimer, 'utf-8');
  console.log('  [OK] Legal pages generated');
}

module.exports = { buildSite };