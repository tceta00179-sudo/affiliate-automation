const fs = require('fs');
const path = require('path');

const CONFIG = {
  site: { name: '精選好物評測', domain: 'yoursite.com', description: '專業產品評測與推薦', language: 'zh-TW', currency: 'TWD' },
  affiliate: { programs: ['amazon', 'sharesale', 'cj'], primary: 'amazon', tag: 'YOURAFFILIATEID-20' },
  schedule: { contentPerDay: 3, socialPostsPerDay: 5, crawlInterval: 'daily', buildInterval: 'daily' },
  seo: { enableSitemap: true, enableRSS: true, enableSchema: true }
};

function log(level, message) {
  const timestamp = new Date().toISOString();
  console.log('[' + timestamp + '] [' + level + '] ' + message);
}

async function runWorkflow() {
  log('info', '=== Affiliate Automation System Starting ===');
  
  const products = require('../data/products.js');
  log('info', 'Loaded ' + products.PRODUCT_DATABASE.length + ' products from ' + products.CATEGORIES.length + ' categories');
  
  log('info', 'Phase 1: Content generation...');
  try {
    const { generateContent } = require('../scripts/content-gen.js');
    await generateContent(products);
    log('success', 'Phase 1 complete');
  } catch (e) {
    log('warn', 'Phase 1 skipped: ' + e.message);
  }
  
  log('info', 'Phase 2: Site building...');
  try {
    const { buildSite } = require('../scripts/site-builder.js');
    await buildSite(products);
    log('success', 'Phase 2 complete');
  } catch (e) {
    log('warn', 'Phase 2 skipped: ' + e.message);
  }
  
  log('info', 'Phase 3: Social media posting...');
  try {
    const { postToSocial } = require('../scripts/social-poster.js');
    await postToSocial(products);
    log('success', 'Phase 3 complete');
  } catch (e) {
    log('warn', 'Phase 3 skipped: ' + e.message);
  }
  
  log('info', 'Phase 4: Analytics tracking...');
  try {
    const { trackPerformance } = require('../scripts/analytics.js');
    await trackPerformance();
    log('success', 'Phase 4 complete');
  } catch (e) {
    log('warn', 'Phase 4 skipped: ' + e.message);
  }
  
  log('success', '=== Workflow Complete ===');
}

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'crawl':
    log('info', 'Product crawling mode (placeholder)');
    break;
  case 'generate':
    (async () => {
      const products = require('../data/products.js');
      const { generateContent } = require('../scripts/content-gen.js');
      await generateContent(products);
    })();
    break;
  case 'build':
    (async () => {
      const products = require('../data/products.js');
      const { buildSite } = require('../scripts/site-builder.js');
      await buildSite(products);
    })();
    break;
  case 'post':
    (async () => {
      const products = require('../data/products.js');
      const { postToSocial } = require('../scripts/social-poster.js');
      await postToSocial(products);
    })();
    break;
  case 'track':
    (async () => {
      const { trackPerformance } = require('../scripts/analytics.js');
      await trackPerformance();
    })();
    break;
  case 'status':
    const stats = { products: 0, pages: 0, posts: 0, clicks: 0, lastUpdate: new Date().toISOString() };
    try { stats.products = require('../data/products.js').PRODUCT_DATABASE.length; } catch(e) {}
    try { const pagesDir = path.join(__dirname, '..', 'public', 'pages'); stats.pages = fs.readdirSync(pagesDir).filter(f => f.endsWith('.html')).length; } catch(e) {}
    try { const a = require('../data/analytics.json'); stats.clicks = a.totalClicks; stats.posts = a.totalPosts; } catch(e) {}
    console.log(JSON.stringify(stats, null, 2));
    break;
  default:
    runWorkflow();
    break;
}

module.exports = { CONFIG, log, runWorkflow };
