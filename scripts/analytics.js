const fs = require('fs');
const path = require('path');
const DATA_DIR = path.join(__dirname, '..', 'data');
const TRACKING_FILE = path.join(DATA_DIR, 'analytics.json');
const REPORTS_DIR = path.join(DATA_DIR, 'reports');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

function initAnalytics() {
  if (!fs.existsSync(TRACKING_FILE)) {
    const initial = { totalPosts: 0, totalClicks: 0, totalConversions: 0, estimatedRevenue: 0, posts: [], clicks: [], conversions: [], dailyStats: [], startDate: new Date().toISOString() };
    fs.writeFileSync(TRACKING_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    console.log('  [OK] Analytics initialized');
  }
}

function recordClick(productId, platform, url) {
  let data = getAnalytics();
  data.totalClicks++;
  data.clicks.push({ id: Date.now(), productId, platform: platform || 'unknown', url: url || '', timestamp: new Date().toISOString() });
  if (data.clicks.length > 5000) data.clicks = data.clicks.slice(-5000);
  fs.writeFileSync(TRACKING_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function recordConversion(productId, commissionRate) {
  let data = getAnalytics();
  data.totalConversions++;
  const commission = commissionRate || 5;
  data.estimatedRevenue += commission;
  data.conversions.push({ id: Date.now(), productId, commission, timestamp: new Date().toISOString() });
  fs.writeFileSync(TRACKING_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function getAnalytics() {
  try { return JSON.parse(fs.readFileSync(TRACKING_FILE, 'utf-8')); }
  catch (e) { return { totalPosts: 0, totalClicks: 0, totalConversions: 0, estimatedRevenue: 0, posts: [], clicks: [], conversions: [], dailyStats: [], startDate: new Date().toISOString() }; }
}

async function trackPerformance() {
  console.log('=== Starting Analytics Tracking ===');
  initAnalytics();
  const data = getAnalytics();
  const today = new Date().toISOString().split('T')[0];
  const todayClicks = (data.clicks || []).filter(c => c.timestamp && c.timestamp.startsWith(today)).length;
  const todayPosts = (data.posts || []).filter(p => p.date === today).length;
  const ctr = todayPosts > 0 ? (todayClicks / todayPosts * 100).toFixed(1) : 0;
  
  // Update or add daily stats
  let dayFound = false;
  (data.dailyStats || []).forEach(ds => {
    if (ds.date === today) { ds.clicks = todayClicks; ds.posts = todayPosts; ds.ctr = parseFloat(ctr); dayFound = true; }
  });
  if (!dayFound) {
    (data.dailyStats || []).push({ date: today, clicks: todayClicks, posts: todayPosts, ctr: parseFloat(ctr), revenue: data.estimatedRevenue });
  }
  if (!data.dailyStats) data.dailyStats = [];
  
  const report = {
    date: today,
    summary: {
      totalPosts: data.totalPosts || 0,
      totalClicks: data.totalClicks || 0,
      totalConversions: data.totalConversions || 0,
      estimatedRevenue: (data.estimatedRevenue || 0).toFixed(2),
      avgCTR: data.dailyStats.length > 0 ? (data.dailyStats.reduce((s, d) => s + (d.ctr || 0), 0) / data.dailyStats.length).toFixed(1) : 0
    },
    topProducts: getProductPerformance(data),
    dailyStats: data.dailyStats.slice(-30)
  };
  
  fs.writeFileSync(path.join(REPORTS_DIR, today + '-report.json'), JSON.stringify(report, null, 2), 'utf-8');
  console.log('  [OK] Report saved: ' + today + '-report.json');
  console.log('  Total clicks: ' + (data.totalClicks || 0));
  console.log('  Estimated revenue: $' + (data.estimatedRevenue || 0));
  console.log('  CTR: ' + ctr + '%');
  return report;
}

function getProductPerformance(data) {
  const clickCounts = {};
  (data.clicks || []).forEach(c => { clickCounts[c.productId] = (clickCounts[c.productId] || 0) + 1; });
  return Object.entries(clickCounts).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([id, clicks]) => ({ id, clicks }));
}

function estimateMonthlyRevenue() {
  const data = getAnalytics();
  const daysActive = Math.max(1, Math.floor((Date.now() - new Date(data.startDate || Date.now()).getTime()) / 86400000));
  const avgDailyClicks = data.totalClicks / daysActive;
  const dailyRevenue = avgDailyClicks * 0.03 * 0.05 * 5;
  return { dailyClicks: avgDailyClicks.toFixed(1), dailyRevenue: dailyRevenue.toFixed(2), monthlyRevenue: (dailyRevenue * 30).toFixed(2), confidence: daysActive > 7 ? 'medium' : 'low' };
}

module.exports = { recordClick, recordConversion, getAnalytics, trackPerformance, estimateMonthlyRevenue };
