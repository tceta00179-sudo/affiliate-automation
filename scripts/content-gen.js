const fs = require('fs');
const path = require('path');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const PAGES_DIR = path.join(PUBLIC_DIR, 'pages');
const META_DIR = path.join(PUBLIC_DIR, 'meta');
[PAGES_DIR, META_DIR].forEach(dir => { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); });

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function generateReviewHTML(product, category, slug) {
  const priceFormatted = product.price.toLocaleString('zh-TW');
  const ratingStars = generateStars(product.rating);
  const featuresList = product.features.map(f => '<li>' + f + '</li>').join('\n          ');
  const prosList = product.pros.map(p => '<li>' + p + '</li>').join('\n            ');
  const consList = product.cons.map(c => '<li>' + c + '</li>').join('\n            ');
  const keywordsStr = (product.seoTags || product.keywords).join(', ');
  const metaDesc = product.metaDescription;
  
  return '<!DOCTYPE html>\n<html lang="zh-TW">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + product.name + ' | 精選好物評測</title>\n<meta name="description" content="' + metaDesc + '">\n<meta name="keywords" content="' + keywordsStr + '">\n<meta property="og:title" content="' + product.name + ' - 產品評測">\n<meta property="og:description" content="' + metaDesc + '">\n<meta property="og:type" content="article">\n<meta name="robots" content="index, follow">\n<link rel="canonical" href="https://yoursite.com/pages/' + slug + '.html">\n<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "' + product.name + '",\n  "description": "' + metaDesc + '",\n  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "' + product.rating + '", "reviewCount": "' + product.reviews + '" },\n  "offers": { "@type": "Offer", "price": "' + priceFormatted + '", "priceCurrency": "TWD", "availability": "https://schema.org/InStock" }\n}\n</script>\n<style>\n* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.8; color: #333; background: #f8f9fa; }\n.container { max-width: 800px; margin: 0 auto; padding: 20px; }\n.header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; }\n.header h1 { font-size: 2em; margin-bottom: 10px; }\n.category-tag { display: inline-block; background: rgba(255,255,255,0.2); padding: 5px 15px; border-radius: 20px; font-size: 0.9em; }\n.content { background: white; margin: 20px auto; padding: 40px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }\n.product-image { width: 100%; max-width: 400px; height: 300px; object-fit: cover; border-radius: 8px; margin: 20px 0; }\n.price-box { background: #fff3cd; border-left: 4px solid #ffc107; padding: 20px; margin: 20px 0; border-radius: 8px; }\n.price { font-size: 2em; color: #d35400; font-weight: bold; }\n.rating { color: #f39c12; font-size: 1.2em; margin: 10px 0; }\n.cta-button { display: block; width: 100%; padding: 18px; background: linear-gradient(135deg, #ff6b6b, #ee5a24); color: white; text-align: center; text-decoration: none; border-radius: 8px; font-size: 1.2em; font-weight: bold; margin: 20px 0; transition: all 0.2s; }\n.cta-button:hover { transform: translateY(-2px); box-shadow: 0 5px 20px rgba(238,90,36,0.3); }\n.pros-cons { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 30px 0; }\n.pros { background: #d4edda; border-left: 4px solid #28a745; padding: 20px; border-radius: 8px; }\n.cons { background: #f8d7da; border-left: 4px solid #dc3545; padding: 20px; border-radius: 8px; }\n.pros h3, .cons h3 { margin-bottom: 15px; }\n.features { background: #e7f3ff; padding: 20px; border-radius: 8px; margin: 20px 0; }\n.features h3 { margin-bottom: 15px; }\n.features ul { list-style: none; padding-left: 0; }\n.features li { padding: 8px 0; border-bottom: 1px solid #bee5eb; }\n.features li:last-child { border-bottom: none; }\n.disclaimer { background: #f8f9fa; padding: 15px; border-radius: 8px; font-size: 0.85em; color: #666; margin-top: 30px; text-align: center; }\n.footer { text-align: center; padding: 40px 20px; color: #666; }\n@media (max-width: 600px) { .pros-cons { grid-template-columns: 1fr; } .content { padding: 20px; } }\n</style>\n</head>\n<body>\n<div class="header">\n<span class="category-tag">' + category.name + '</span>\n<h1>' + product.name + '</h1>\n<div class="rating">' + ratingStars + ' <span>' + product.rating + '</span> (' + product.reviews.toLocaleString() + ' 則評論)</div>\n</div>\n<div class="container">\n<div class="content">\n<img src="' + product.image + '" alt="' + product.name + '" class="product-image">\n<div class="price-box">\n<div class="price">' + priceFormatted + ' 元</div>\n<p>點擊下方按鈕前往 Amazon 購買，透過我們的聯盟連結可享受優惠價格</p>\n</div>\n<a href="' + product.affiliateUrl + '" target="_blank" rel="noopener noreferrer sponsor" class="cta-button">前往 Amazon 購買</a>\n<h2>產品介紹</h2>\n<p>' + metaDesc + '，這款產品在' + category.name + '類別中表現出色</p>\n<div class="features"><h3>產品特色</h3><ul>\n' + featuresList + '\n</ul></div>\n<div class="pros-cons">\n<div class="pros"><h3>優點</h3><ul>\n' + prosList + '\n</ul></div>\n<div class="cons"><h3>缺點</h3><ul>\n' + consList + '\n</ul></div>\n</div>\n<h2>購買建議</h2>\n<p>如果您正在尋找優質的' + category.name + '產品，' + product.name + '是不錯的選擇</p>\n<a href="' + product.affiliateUrl + '" target="_blank" rel="noopener noreferrer sponsor" class="cta-button">立即購買</a>\n<div class="disclaimer"><p>本頁面包含聯盟連結，我們可能從符合條件的購買中獲得佣金</p></div>\n</div>\n<div class="footer"><p>© 2026 精選好物評測 | <a href="/">返回首頁</a></p></div>\n</div>\n</body></html>';
}

function generateReview(product, category) {
  const slug = product.name.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '-').toLowerCase();
  const html = generateReviewHTML(product, category, slug);
  const filename = slug + '.html';
  const filepath = path.join(PAGES_DIR, filename);
  const encoder = new TextEncoder();
  fs.writeFileSync(filepath, encoder.encode(html), 'utf-8');
  const meta = { slug, title: product.metaDescription, keywords: product.seoTags || product.keywords, category: category.name, price: product.price, rating: product.rating, affiliateUrl: product.affiliateUrl, publishedAt: new Date().toISOString().split('T')[0], lastModified: new Date().toISOString() };
  fs.writeFileSync(path.join(META_DIR, slug + '.json'), JSON.stringify(meta, null, 2), 'utf-8');
  return { slug, filename, filepath };
}

function generateComparison(products, category) {
  const catProducts = products.PRODUCT_DATABASE.filter(p => p.category === category.id);
  if (catProducts.length === 0) return;
  
  const sorted = catProducts.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  const slug = category.id + '-comparison';
  
  let tableRows = '';
  sorted.forEach((p, i) => {
    const rank = i + 1;
    const rankBadge = rank === 1 ? '<span class="rank-badge">1</span>' : '<span class="rank-badge">' + rank + '</span>';
    tableRows += '<tr><td>' + rankBadge + p.name + '</td><td>' + generateStars(p.rating) + ' ' + p.rating + '</td><td>' + p.price.toLocaleString('zh-TW') + ' 元</td><td><a href="' + p.affiliateUrl + '" target="_blank" class="buy-btn">購買</a></td></tr>\n';
  });
  
  const html = '<!DOCTYPE html>\n<html lang="zh-TW">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + category.name + ' 推薦 TOP ' + sorted.length + ' | 精選好物評測</title>\n<meta name="description" content="' + category.name + ' 產品推薦排行，精選優質產品比價">\n<meta name="robots" content="index, follow">\n<style>\n* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.8; color: #333; background: #f8f9fa; }\n.container { max-width: 900px; margin: 0 auto; padding: 20px; }\n.header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; }\n.header h1 { font-size: 2em; margin-bottom: 10px; }\n.content { background: white; margin: 20px auto; padding: 40px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }\ntable { width: 100%; border-collapse: collapse; margin: 20px 0; }\nth, td { padding: 15px; text-align: left; border-bottom: 1px solid #dee2e6; }\nth { background: #f8f9fa; font-weight: 600; }\ntr:hover { background: #f8f9fa; }\n.buy-btn { display: inline-block; padding: 8px 20px; background: #ff6b6b; color: white; text-decoration: none; border-radius: 5px; font-size: 0.9em; }\n.rank-badge { display: inline-block; width: 30px; height: 30px; background: #ffc107; color: #333; border-radius: 50%; text-align: center; line-height: 30px; font-weight: bold; margin-right: 10px; }\n.footer { text-align: center; padding: 40px 20px; color: #666; }\n.disclaimer { background: #f8f9fa; padding: 15px; border-radius: 8px; font-size: 0.85em; color: #666; margin-top: 30px; text-align: center; }\n</style>\n</head>\n<body>\n<div class="header">\n<h1>TOP ' + sorted.length + ' ' + category.name + '</h1>\n<p>2026 年最新推薦排行</p>\n</div>\n<div class="container">\n<div class="content">\n<p>' + category.name + ' 產品推薦，為您精選最優質的 ' + category.name + ' 產品</p>\n<table>\n<thead><tr><th>產品名稱</th><th>評分</th><th>價格</th><th>購買</th></tr></thead>\n<tbody>\n' + tableRows + '</tbody>\n</table>\n<div class="disclaimer"><p>本頁面包含聯盟連結，我們可能從符合條件的購買中獲得佣金</p></div>\n</div>\n<div class="footer"><p>© 2026 精選好物評測</p><p><a href="/">返回首頁</a></p></div>\n</div>\n</body></html>';
  
  const filepath = path.join(PAGES_DIR, slug + '.html');
  const encoder = new TextEncoder();
  fs.writeFileSync(filepath, encoder.encode(html), 'utf-8');
  console.log('  [OK] Generated: ' + slug + '.html');
}

function generateHomepage(products) {
  const productCards = products.PRODUCT_DATABASE.slice(0, 6).map(p => {
    return '<div class="product-card"><a href="/pages/' + p.name.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '-').toLowerCase() + '.html"><img src="/images/products/' + p.name.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '-').toLowerCase() + '.jpg" alt="' + p.name + '" onerror="this.src=' + "'" + '/images/placeholder.svg' + "'" + '><h3>' + p.name + '</h3><div class="rating">' + generateStars(p.rating) + ' ' + p.rating + '</div><div class="price">' + p.price.toLocaleString('zh-TW') + ' 元</div></a></div>';
  }).join('\n    ');
  
  const html = '<!DOCTYPE html>\n<html lang="zh-TW">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>精選好物評測 - 專業產品推薦</title>\n<meta name="description" content="精選好物評測，為您提供專業的 3C、家居、美妝、健身產品評測與推薦">\n<meta name="robots" content="index, follow">\n<link rel="stylesheet" href="/css/main.css">\n</head>\n<body>\n<header class="header">\n<h1>精選好物評測</h1>\n<p>專業評測，精選好物</p>\n</header>\n<main class="container">\n<section class="categories">\n<h2>產品類別</h2>\n<div class="category-grid">\n<a href="/pages/tech-comparison.html" class="category-link">3C 科技</a>\n<a href="/pages/home-comparison.html" class="category-link">家居生活</a>\n<a href="/pages/beauty-comparison.html" class="category-link">美妝保養</a>\n<a href="/pages/fitness-comparison.html" class="category-link">運動健身</a>\n<a href="/pages/books-comparison.html" class="category-link">書籍文具</a>\n</div>\n</section>\n<section class="featured">\n<h2>熱門產品</h2>\n<div class="product-grid">\n' + productCards + '\n</div>\n</section>\n<section class="about">\n<h2>關於我們</h2>\n<p>我們專注於產品評測，為您提供真實、客觀的產品資訊，幫助您做出明智的購買決定。</p>\n</section>\n</main>\n<footer class="footer">\n<p>© 2026 精選好物評測</p>\n<p><a href="/">返回首頁</a></p>\n</footer>\n</body></html>';
  
  const encoder = new TextEncoder();
  fs.writeFileSync(path.join(PUBLIC_DIR, 'index.html'), encoder.encode(html), 'utf-8');
  console.log('  [OK] Generated: index.html');
}

function generateContent(products) {
  console.log('=== Starting Content Generation ===');
  let count = 0;
  
  products.PRODUCT_DATABASE.forEach(product => {
    const category = products.CATEGORIES.find(c => c.id === product.category);
    if (category) {
      generateReview(product, category);
      count++;
    }
  });
  
  products.CATEGORIES.forEach(category => {
    generateComparison(products, category);
  });
  
  generateHomepage(products);
  
  console.log('Generated ' + count + ' product pages');
  return count;
}

module.exports = { generateContent };