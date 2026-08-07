const fs = require('fs');
const path = require('path');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const DATA_DIR = path.join(__dirname, '..', 'data');
const POSTS_FILE = path.join(DATA_DIR, 'social-posts.json');
const TRACKING_FILE = path.join(DATA_DIR, 'analytics.json');

const POST_TEMPLATES = {
  facebook: [
    (p) => '?? ' + p.name + ' ��������X�l�I\n\n' + p.metaDescription + '\n\n? ' + p.rating + ' �� | ?? ' + p.price.toLocaleString('zh-TW') + ' ��\n\n?? �I���d�ݧ�������Gyoursite.com/pages/' + p.name.replace(/[^a-zA-Z0-9]/g,'-').toLowerCase() + '.html\n\n#���� #���� #' + p.name.split(' ')[0],
    (p) => '���b��n���ܡH\n\n' + p.name + ' �O�A���i���L����ܡI\n\n?? �����G' + p.rating + '/5\n?? ����G' + p.price.toLocaleString('zh-TW') + ' ��\n\n�u�I�G' + p.pros.slice(0,3).join('�B') + '\n\n?? ����������s��\n\n#�n������ #' + p.category
  ],
  twitter: [
    (p) => '? ' + p.name + '\n\n' + p.rating + '? | ' + p.price.toLocaleString('zh-TW') + ' ��\n\n' + p.metaDescription.substring(0, 80) + '...\n\n#���� #����',
    (p) => '��觹�� ' + p.name + ' ������\n\n' + p.pros[0] + ' �O�����H���A���S�I\n\n������� ��\n\n#3C #����'
  ],
  instagram: [
    (p) => '?? �}�c�����G' + p.name + '\n\n? ' + p.rating + ' �行銷聯盟2/[^a-zA-Z0-9]/g, '-').toLowerCase();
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