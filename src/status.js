const fs = require('fs');
const path = require('path');
const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const LOG_FILE = path.join(PROJECT, 'data', 'automation.log');
const ANALYTICS_FILE = path.join(PROJECT, 'data', 'analytics.json');
const REPORTS_DIR = path.join(PROJECT, 'data', 'reports');
const PAGES_DIR = path.join(PROJECT, 'public', 'pages');
const META_DIR = path.join(PROJECT, 'public', 'meta');

function getStatus() {
  const status = {
    timestamp: new Date().toISOString(),
    service: 'running',
    pages: 0,
    meta: 0,
    reports: 0,
    analytics: null,
    lastRun: null
  };
  try { status.pages = fs.readdirSync(PAGES_DIR).filter(f => f.endsWith('.html')).length; } catch(e) {}
  try { status.meta = fs.readdirSync(META_DIR).filter(f => f.endsWith('.json')).length; } catch(e) {}
  try { status.reports = fs.readdirSync(REPORTS_DIR).filter(f => f.endsWith('.json')).length; } catch(e) {}
  try { status.analytics = JSON.parse(fs.readFileSync(ANALYTICS_FILE, 'utf-8')); } catch(e) {}
  try {
    const log = fs.readFileSync(LOG_FILE, 'utf-8');
    const matches = log.match(/\\[(.*?)\\] Workflow completed/);
    if (matches) status.lastRun = matches[1];
  } catch(e) {}
  return status;
}

console.log(JSON.stringify(getStatus(), null, 2));