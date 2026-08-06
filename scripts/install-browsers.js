const { chromium, firefox, webkit } = require('playwright');
const path = require('path');
const fs = require('fs');

const logFile = path.join(process.cwd(), 'data', 'playwright-install.log');

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(logFile, line + '\\n');
}

async function installBrowsers() {
  log('Installing Playwright browsers...');
  try {
    await chromium.launch();
    log('Chromium ready');
  } catch (e) {
    log('Chromium error: ' + e.message);
  }
}

installBrowsers().catch(e => log('Fatal: ' + e.message));