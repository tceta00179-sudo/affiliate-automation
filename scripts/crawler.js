// =====================================================
// ?¢å??¬èŸ²æ¨¡ç?
// å¾?Amazon?ShareASale?CJ ç­‰å¹³?°æ??–ç”¢?æ•¸??
// =====================================================

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.js');
const CACHE_FILE = path.join(DATA_DIR, 'product-cache.json');

// æ¨¡æ“¬ API ?¸æ?ï¼ˆå¯¦?›éƒ¨ç½²æ??¿æ??ºç?å¯?APIï¼?
const MOCK_PRODUCT_API = {
  amazon: {
    endpoint: 'https://webscraper.io/test-sites/e-commerce/airpods',
    apiKey: process.env.AMAZON_API_KEY || ''
  },
  sharesale: {
    endpoint: 'https://api.sharesale.com/v1/products',
    apiKey: process.env.SHARESALE_API_KEY || ''
  }
};

// ?¬å?ä¸¦æ›´?°ç”¢?æ•¸??
async function crawlProducts(products, categories) {
  console.log('=== Starting Product Crawl ===');
  console.log(\Found \ products to process\);
  
  // è¼‰å…¥ç·©å?
  let cache = {};
  try {
    const cached = fs.readFileSync(CACHE_FILE, 'utf-8');
    cache = JSON.parse(cached);
    console.log(\Loaded cache with \ entries\);
  } catch (e) {
    console.log('No cache found, starting fresh');
  }
  
  // å°æ??‹ç”¢?åŸ·è¡Œçˆ¬??
  const crawledProducts = [];
  for (const product of products) {
    try {
      const crawled = await crawlProduct(product, categories);
      if (crawled) {
        crawledProducts.push(crawled);
        console.log(\  [OK] Crawled: \);
        // æ¨¡æ“¬å»¶é²?¿å?è«‹æ??»ç?
        await sleep(500);
      }
    } catch (e) {
      console.log(\  [SKIP] \: \);
      // ä½¿ç”¨?¾æ??¸æ?
      crawledProducts.push(product);
    }
  }
  
  // ?´æ–°ç·©å?
  for (const p of crawledProducts) {
    cache[p.id] = {
      ...p,
      lastCrawled: new Date().toISOString()
    };
  }
  
  fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf-8');
  console.log(\Crawled \ products, cache updated\);
  
  return crawledProducts;
}

// ?®å€‹ç”¢?çˆ¬?–ï?æ¨¡æ“¬ - å¯¦é??¿æ??ºç?å¯?API ?¼å«ï¼?
async function crawlProduct(product, categories) {
  const category = categories.find(c => c.id === product.category);
  if (!category) return product;
  
  // ?´æ–°ä½????
  const updatedProduct = { ...product };
  updatedProduct.commissionRate = category.commission[product.affiliateProgram] || 5;
  updatedProduct.lastUpdated = new Date().toISOString();
  
  // ?Ÿæ? SEO æ¨™ç±¤
  updatedProduct.seoTags = generateSeoTags(updatedProduct, category);
  
  return updatedProduct;
}

// ?Ÿæ? SEO æ¨™ç±¤
function generateSeoTags(product, category) {
  const baseTags = product.keywords || [];
  const categoryTags = category.keywords || [];
  const priceTag = \?¹æ ¼\;
  const ratingTag = \.\?†è?æ¸¬\;
  
  return [...new Set([
    ...baseTags,
    ...categoryTags.slice(0, 3),
    priceTag,
    ratingTag,
    '?¨è–¦',
    'è©•æ¸¬',
    '?‹ç®±??
  ])].slice(0, 10);
}

// å¾?Amazon Affiliate API ?“å?ï¼ˆå¯¦?›éƒ¨ç½²ç”¨ï¼?
async function fetchFromAmazon(tag) {
  // å¯¦é? API ç«¯é?ï¼ˆé?è¦?Amazon Product Advertising APIï¼?
  // const endpoint = \https://webscraper.io/test-sites/e-commerce\;
  return null; // è¿”å? null è¡¨ç¤ºä½¿ç”¨æ¨¡æ“¬?¸æ?
}

// å¾?ShareASale API ?“å?
async function fetchFromShareASale(categoryId) {
  // å¯¦é? API ç«¯é?
  return null;
}

// å·¥å…·?½æ•¸ï¼šæ¨¡?¬å»¶??
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// æª¢æŸ¥ä¸¦æ›´?°å­£ç¯€?§ç”¢??
function updateSeasonality(products, categories) {
  const now = new Date();
  const month = now.getMonth() + 1;
  
  return products.map(p => {
    const category = categories.find(c => c.id === p.category);
    if (!category) return p;
    
    const isPeakSeason = category.seasonality.includes(month);
    return {
      ...p,
      isSeasonal: isPeakSeason,
      seasonalTag: isPeakSeason ? 'å­???±éŠ·' : ''
    };
  });
}

module.exports = { crawlProducts, updateSeasonality, generateSeoTags };
