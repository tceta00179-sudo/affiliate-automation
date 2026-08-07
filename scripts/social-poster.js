const fs = require('fs');
const path = require('path');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const DATA_DIR = path.join(__dirname, '..', 'data');
const POSTS_FILE = path.join(DATA_DIR, 'social-posts.json');
const TRACKING_FILE = path.join(DATA_DIR, 'analytics.json');

const POST_TEMPLATES = {
  facebook: [
    (p) => '?? ' + p.name + ' 完整評測出爐！\n\n' + p.metaDescription + '\n\n? ' + p.rating + ' 分 | ?? ' + p.price.toLocaleString('zh-TW') + ' 元\n\n?? 點擊查看完整評測：yoursite.com/pages/' + p.name.replace(/[^a-zA-Z0-9]/g,'-').toLowerCase() + '.html\n\n#評測 #推薦 #' + p.name.split(' ')[0],
    (p) => '正在找好物嗎？\n\n' + p.name + ' 是你不可錯過的選擇！\n\n?? 評分：' + p.rating + '/5\n?? 價格：' + p.price.toLocaleString('zh-TW') + ' 元\n\n優點：' + p.pros.slice(0,3).join('、') + '\n\n?? 完整評測見連結\n\n#好物推薦 #' + p.category
  ],
  twitter: [
    (p) => '? ' + p.name + '\n\n' + p.rating + '? | ' + p.price.toLocaleString('zh-TW') + ' 元\n\n' + p.metaDescription.substring(0, 80) + '...\n\n#評測 #推薦',
    (p) => '剛剛完成 ' + p.name + ' 的評測\n\n' + p.pros[0] + ' 是最讓人驚艷的特點\n\n完整評測 →\n\n#3C #評測'
  ],
  instagram: [
    (p) => '?? 開箱評測：' + p.name + '\n\n? ' + p.rating + ' 顆星推薦\n?? ' + p.price.toLocaleString('zh-TW') + ' 元\n\n' + p.features.slice(0,3).map((f,i) => (i+1) + '. ' + f).join('\n') + '\n\n?? 連結在 bio\n\n#' + p.category + ' #開箱 #評測 #推薦 #好物分享 #' + p.name.split(' ')[0]
  ]
};

async function postToSocial(products) {
  console.log('=== Starting Social Media Posting ===');
  const today = new Date().toISOString().split('T')[0];
  const shuffled = [...products.PRODUCT_DATABASE].sort(() => Math.random() - 0.5);
  const todaysProducts = shuffled.slice(0, 3);
  
  let analytics = {};
  try { analytics = JSON.parse(fs.readFileSync(TRACKING_FILE, 'utf-8')); }
  catch (e) { analytics = { totalPosts: 0, totalClicks: 0, posts: [], clicks: [] }; }
  
  let posts = [];
  try { posts = JSON.parse(fs.readFileSync(POSTS_FILE, 'utf-8')); }
  catch (e) { posts = []; }
  
  for (const product of todaysProducts) {
    const slug = product.name.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
    const platformPosts = {};
    
    ['facebook', 'twitter', 'instagram'].forEach(platform => {
      const templates = POST_TEMPLATES[platform];
      const template = templates[Math.floor(Math.random() * templates.length)];
      platformPosts[platform] = {
        platform, content: template(product), product: product.name,
        postedAt: new Date().toISOString(), status: 'pending'
      };
    });
    
    posts.push({ id: slug, product: product.name, productSlug: slug, platforms: platformPosts, createdAt: new Date().toISOString() });
    analytics.totalPosts += 3;
    console.log('  [OK] Generated posts for: ' + product.name);
  }
  
  fs.writeFileSync(POSTS_FILE, JSON.stringify(posts, null, 2), 'utf-8');
  fs.writeFileSync(TRACKING_FILE, JSON.stringify(analytics, null, 2), 'utf-8');
  console.log('  [OK] ' + posts.length + ' product posts generated');
  return posts;
}

function recordClick(productId, platform) {
  let data = {};
  try { data = JSON.parse(fs.readFileSync(TRACKING_FILE, 'utf-8')); }
  catch (e) { data = { totalPosts: 0, totalClicks: 0, clicks: [] }; }
  data.totalClicks++;
  data.clicks.push({ productId, platform, timestamp: new Date().toISOString() });
  if (data.clicks.length > 5000) data.clicks = data.clicks.slice(-5000);
  fs.writeFileSync(TRACKING_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

module.exports = { postToSocial, recordClick };