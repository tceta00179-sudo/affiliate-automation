const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const NODE_BIN = 'C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe';

function log(msg) {
  console.log('[' + new Date().toISOString() + '] ' + msg);
}

function runWorkflow() {
  log('Running full automation workflow...');
  try {
    const cmd = NODE_BIN + ' ' + path.join(PROJECT, 'src/index.js') + ' full';
    const result = execSync(cmd, {
      cwd: PROJECT,
      encoding: 'utf8',
      timeout: 120000
    });
    log('Workflow completed');
    return true;
  } catch (e) {
    log('Error: ' + e.message);
    return false;
  }
}

function getStatus() {
  const status = {
    timestamp: new Date().toISOString(),
    service: 'running',
    pages: 0,
    meta: 0,
    reports: 0,
    analytics: null
  };
  
  try { status.pages = fs.readdirSync(path.join(PROJECT, 'public/pages')).filter(f => f.endsWith('.html')).length; } catch(e) {}
  try { status.meta = fs.readdirSync(path.join(PROJECT, 'public/meta')).filter(f => f.endsWith('.json')).length; } catch(e) {}
  try { status.reports = fs.readdirSync(path.join(PROJECT, 'data/reports')).filter(f => f.endsWith('.json')).length; } catch(e) {}
  try { status.analytics = JSON.parse(fs.readFileSync(path.join(PROJECT, 'data/analytics.json'), 'utf-8')); } catch(e) {}
  
  return status;
}

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case 'workflow':
    runWorkflow();
    break;
  case 'status':
    console.log(JSON.stringify(getStatus(), null, 2));
    break;
  default:
    console.log('Usage: node deploy.js [workflow|status]');
    break;
}