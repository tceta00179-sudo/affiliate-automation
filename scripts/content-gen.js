const fs = require('fs');
const path = require('path');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const PAGES_DIR = path.join(PUBLIC_DIR, 'pages');
const META_DIR = path.join(PUBLIC_DIR, 'meta');
[PAGES_DIR, META_DIR].forEach(dir => { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); });

function generateStars(rating) {
  return '\u2605'.repeat(Math.floor(rating)) + '\u2606'.repeat(5 - Math.floor(rating));
}

function generateReviewHTML(product, category, slug) {
  const priceFormatted = product.price.toLocaleString('zh-TW');
  const ratingStars = generateStars(product.rating);
  const featuresList = product.features.map(f => '<li>' + f + '</li>').join('\n          ');
  const prosList = product.pros.map(p => '<li>' + p + '</li>').join('\n            ');
  const consList = product.cons.map(c => '<li>' + c + '</li>').join('\n            ');
  const keywordsStr = (product.seoTags || product.keywords).join(', ');
  const metaDesc = product.metaDescription;
  
  return '<!DOCTYPE html>\n<html lang="zh-TW">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + product.name + ' | ���n������</title>\n<meta name="description" content="' + metaDesc + '">\n<meta name="keywords" content="' + keywordsStr + '">\n<meta property="og:title" content="' + product.name + ' - �Բӵ���">\n<meta property="og:description" content="' + metaDesc + '">\n<meta property="og:type" content="article">\n<meta name="robots" content="index, follow">\n<link rel="canonical" href="https://yoursite.com/pages/' + slug + '.html">\n<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Product",\n  "name": "' + product.name + '",\n  "description": "' + metaDesc + '",\n  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "' + product.rating + '", "reviewCount": "' + product.reviews + '" },\n  "offers": { "@type": "Offer", "price": "' + priceFormatted + '", "priceCurrency": "TWD", "availability": "https://schema.org/InStock" }\n}\n</script>\n<style>\n* { margin: 0; padding: 0; box-sizing: border-box; }\nbody { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.8; color: #333; background: #f8f9fa; }\n.container { max-width: 800px; margin: 0 auto; padding: 20px; }\n.header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; }\n.header h1 { font-size: 2em; margin-bottom: 10px; }\n.category-tag { display: inline-block; background: rgba(255,255,255,0.2); padding: 5px 15px; border-radius: 20px; font-size: 0.9em; }\n.content { background: white; margin: 20px auto; padding: 40px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }\n.product-image { width: 100%; max-width: 400px; height: 300px; object-fit: cover; border-radius: 8px; margin: 20px 0; }\n.price-box { background: #fff3cd; border-left: 4px solid #ffc107; padding: 20px; margin: 20px 0; border-radius: 8px; }\n.price { font-size: 2em; color: #d35400; font-weight: bold; }\n.rating { color: #f39c12; font-size: 1.2em; margin: 10px 0; }\n.cta-button { display: block; width: 100%; padding: 18px; background: linear-gradient(135deg, #ff6b6b, #ee5a24); color: white; text-align: center; text-decoration: none; border-radius: 8px; font-size: 1.2em; font-weight: bold; margin: 20px 0; transition: all 0.2s; }\n.cta-button:hover { transform: translateY(-2px); box-shadow: 0 5px 20px rgba(238,90,36,0.3); }\n.pros-cons { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 30px 0; }\n.pros { background: #d4edda; border-left: 4px solid #28a745; padding: 20px; border-radius: 8px; }\n.cons { background: #f8d7da; border-left: 4px solid #dc3545; padding: 20px; border-radius: 8px; }\n.pros h3, .cons h3 { margin-bottom: 15px; }\n.features { background: #e7f3ff; padding: 20px; border-radius: 8px; margin: 20px 0; }\n.features h3 { margin-bottom: 15px; }\n.features ul { list-style: none; padding-left: 0; }\n.features li { padding: 8px 0; border-bottom: 1px solid #bee5eb; }\n.features li:last-child { border-bottom: none; }\n.disclaimer { background: #f8f9fa; padding: 15px; border-radius: 8px; font-size: 0.85em; color: #666; margin-top: 30px; text-align: center; }\n.footer { text-align: center; padding: 40px 20px; color: #666; }\n@media (max-width: 600px) { .pros-cons { grid-template-columns: 1fr; } .content { padding: 20px; } }\n</style>\n</head>\n<body>\n<div class="header">\n<span class="category-tag">' + category.name + '</span>\n<h1>' + product.name + '</h1>\n<div class="rating">' + ratingStars + ' <span>' + product.rating + '</span> (' + product.reviews.toLocaleString() + ' �h����)</div>\n</div>\n<div class="container">\n<div class="content">\n<img src="' + product.image + '" alt="' + product.name + '" class="product-image">\n<div class="price-box">\n<div class="price">' + priceFormatted + ' ��</div>\n<p>����i��]�P�P���ʦ��ܰʡA���I���U����s�d�ݳ̷s����</p>\n</div>\n<a href="' + product.affiliateUrl + '" target="_blank" rel="noopener noreferrer sponsor" class="cta-button">�d��Amazon���� �ʶR</a>\n<h2>���~����</h2>\n<p>' + metaDesc + '�C�o�ڲ��~�b' + category.name + '���O����{�X��C</p>\n<div class="features"><h3>�D�n�S�I</h3><ul>\n' + featuresList + '\n</ul></div>\n<div class="pros-cons">\n<div class="pros"><h3>�u�I</h3><ul>\n' + prosList + '\n</ul></div>\n<div class="cons"><h3>���I</h3><ul>\n' + consList + '\n</ul></div>\n</div>\n<h2>�ʶR��ĳ</h2>\n<p>�p�G�z���b�M��@��' + category.name + '���~�A' + product.name + '�O�ȱo�Ҽ{����ܡC</p>\n<a href="' + product.affiliateUrl + '" target="_blank" rel="noopener noreferrer sponsor" class="cta-button">�ߧY�d�ݻ���</a>\n<div class="disclaimer"><p>����t�行銷聯盟2/p></div>\n</div>\n<div class="footer"><p>�P�¾\Ū�I�p�������D�A�w��d�����סC</p><p><a href="/">����</a></p></div>\n</div>\n</body></html>';
}

function generateReview(product, category) {
  const slug = product.name.replace(/[^\\u4e00-\\u9fa5a-zA-Z0-9]/g, '-').toLowerCase();
  const html = generateReviewHTML(product, category, slug);
  const filename = slug + '.html';
  const filepath = path.join(PAGES_DIR, filename);
  fs.writeFileSync(filepath, html, 'utf-8');
  const meta = { slug, title: product.metaDescription, keywords: product.seoTags || product.keywords, category: category.name, price: product.price, rating: product.rating, affiliateUrl: product.affiliateUrl, publishedAt: new Date().toISOString().split('T')[0], lastModified: new Date().toISOString() };
  fs.writeFileSync(path.join(META_DIR, slug + '.json'), JSON.stringify(meta, null, 2), 'utf-8');
  return { filename, filepath, meta };
}

function generateComparisonHTML(products, category, slug) {
  const tableRows = products.map((p, i) => {
    return '<tr><td><span class="rank-badge">' + (i+1) + '</span>' + p.name + '</td><td>' + p.rating + ' <span style="color:#f39c12">\u2605</span></td><td>' + p.price.toLocaleString('zh-TW') + ' ��</td><td><a href="' + p.affiliateUrl + '" target="_blank" rel="noopener noreferrer sponsor" class="buy-btn">�d��</a></td></tr>';
  }).join('\n    ');
  return '<!DOCTYPE html><html lang="zh-TW"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' + category.name + '����TOP' + products.length + '�� | ���n������</title><meta name="description" content="' + category.name + '�M�~�������"><meta name="robots" content="index, follow"><style>* { margin: 0; padding: 0; box-sizing: border-box; } body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.8; color: #333; background: #f8f9fa; } .container { max-width: 900px; margin: 0 auto; padding: 20px; } .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; } .header h1 { font-size: 2em; margin-bottom: 10px; } .content { background: white; margin: 20px auto; padding: 40px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); } table { width: 100%; border-collapse: collapse; margin: 20px 0; } th, td { padding: 15px; text-align: left; border-bottom: 1px solid #dee2e6; } th { background: #f8f9fa; font-weight: 600; } tr:hover { background: #f8f9fa; } .buy-btn { display: inline-block; padding: 8px 20px; background: #ff6b6b; color: white; text-decoration: none; border-radius: 5px; font-size: 0.9em; } .rank-badge { display: inline-block; width: 30px; height: 30px; background: #ffc107; color: #333; border-radius: 50%; text-align: center; line-height: 30px; font-weight: bold; margin-right: 10px; } .footer { text-align: center; padding: 40px 20px; color: #666; } .disclaimer { background: #f8f9fa; padding: 15px; border-radius: 8px; font-size: 0.85em; color: #666; margin-top: 30px; text-align: center; }</style></head><body><div class="header"><h1>TOP ' + category.name + '</h1><p>2026�~�̷s�������</p></div><div class="container"><div class="content"><p>���嬰�z���' + category.name + '���O���̭ȱo�ʶR��' + products.length + '�ڲ��~�C</p><table><thead><tr><th>�ƦW</th><th>���~�W��</th><th>����</th><th>����</th><th>�ʶR</th></tr></thead><tbody>\n' + tableRows + '\n</tbody></table><div class="disclaimer"><p>����t�行銷聯盟2/p></div></div><div class="footer"><p>�P�¾\Ū</p><p><a href="/">�^�쭺��</a></p></div></div></body></html>';
}

function generateHomepage(products, categories) {
  const latest = products.PRODUCT_DATABASE.slice(0, 6);
  const productCards = latest.map(p => {
    const pname = p.name.replace(/[^\\u4e00-\\u9fa5a-zA-Z0-9]/g, '-').toLowerCase();
    return '<div class="product-card"><a href="/pages/' + pname + '.html"><img src="' + p.image + '" alt="' + p.name + '" onerror="this.src=\'/images/placeholder.svg\'"><h3>' + p.name + '</h3><div class="rating">' + generateStars(p.rating) + ' ' + p.rating + '</div><div class="price">' + p.price.toLocaleString('zh-TW') + ' ��</div></a></div>';
  }).join('\n    ');
  const categoryLinks = categories.map(c => '<a href="/pages/' + c.id + '-comparison.html" class="category-link">' + c.name + '</a>').join('\n    ');
  const html = '<!DOCTYPE html><html lang="zh-TW"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>���n������ - �M�~���~����</title><meta name="description" content="�M�~���~���行銷聯盟2/css/main.css"><style>* { margin: 0; padding: 0; box-sizing: border-box; } body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; line-height: 1.8; color: #333; background: #f8f9fa; } .container { max-width: 900px; margin: 0 auto; padding: 20px; } .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px; text-align: center; } .header h1 { font-size: 2.2em; margin-bottom: 10px; } .categories { margin: 30px 0; } .categories h2, .featured h2, .about h2 { margin-bottom: 20px; } .category-grid { display: flex; flex-wrap: wrap; gap: 15px; } .category-link { display: inline-block; padding: 12px 24px; background: white; border-radius: 8px; text-decoration: none; color: #667eea; font-weight: 600; box-shadow: 0 2px 8px rgba(0,0,0,0.05); } .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; } .product-card { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.05); } .product-card:hover { transform: translateY(-5px); } .product-card a { display: block; padding: 20px; text-decoration: none; color: #333; } .product-card img { width: 100%; height: 180px; object-fit: cover; } .product-card h3 { font-size: 1em; margin: 10px 0; } .rating { color: #f39c12; } .price { font-size: 1.3em; color: #d35400; font-weight: bold; margin-top: 10px; } .about { background: white; padding: 30px; border-radius: 12px; margin: 30px 0; } .about p { color: #666; } .footer { text-align: center; padding: 40px 20px; color: #666; } .footer a { color: #667eea; } @media (max-width: 600px) { .product-grid { grid-template-columns: 1fr; } }</style></head><body><header class="header"><h1>���n������</h1><p>�M�~�����A�����ʪ�</p></header><main class="container"><section class="categories"><h2>���~����</h2><div class="category-grid">' + categoryLinks + '</div></section><section class="featured"><h2>�̷s����</h2><div class="product-grid">' + productCards + '</div></section><section class="about"><h2>����ڭ�</h2><p>�ڭ̬O�@�ռ��R���~�������ζ��A�P�O�󴣨ѫ��[�B��Ϊ����~���行銷聯盟2/p></section></main><footer class="footer"><p>c 2026 ���n������</p></footer></body></html>';
  fs.writeFileSync(path.join(PUBLIC_DIR, 'index.html'), html, 'utf-8');
}

async function generateContent(products) {
  const { CATEGORIES } = require('../data/products.js');
  console.log('=== Starting Content Generation ===');
  const results = [];
  for (const product of products.PRODUCT_DATABASE) {
    const category = CATEGORIES.find(c => c.id === product.category);
    if (!category) continue;
    const result = generateReview(product, category);
    results.push(result);
    console.log('  [OK] Generated: ' + result.filename);
  }
  for (const category of CATEGORIES) {
    const cp = products.PRODUCT_DATABASE.filter(p => p.category === category.id);
    if (cp.length > 0) {
      const result = generateComparison(cp, category);
      results.push(result);
      console.log('  [OK] Generated: ' + result.filename);
    }
  }
  generateHomepage(products, CATEGORIES);
  console.log('  [OK] Generated: index.html');
  console.log('Generated ' + results.length + ' pages total');
  return results;
}

function generateComparison(products, category) {
  const slug = category.id + '-comparison';
  const html = generateComparisonHTML(products, category, slug);
  const filename = slug + '.html';
  fs.writeFileSync(path.join(PAGES_DIR, filename), html, 'utf-8');
  return { filename, path: path.join(PAGES_DIR, filename) };
}

module.exports = { generateContent, generateReview, generateComparison };