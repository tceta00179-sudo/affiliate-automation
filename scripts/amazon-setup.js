const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const LOG_FILE = path.join(PROJECT, 'data', 'browser.log');

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\\n');
}

async function main() {
  log('Starting browser automation...');
  
  // Try to launch with existing Edge
  const browser = await chromium.launch({
    headless: false,
    executablePath: 'C:\\\\Program Files (x86)\\\\Microsoft\\\\Edge\\\\Application\\\\msedge.exe'
  });
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
  await page.goto('https://affiliate-program.amazon.com/', { waitUntil: 'networkidle', timeout: 30000 });
  log('Navigated to Amazon Associates');
  
  await page.screenshot({ path: path.join(PROJECT, 'data', 'amazon-page.png'), fullPage: true });
  log('Screenshot saved');
  
  const url = page.url();
  log('Current URL: ' + url);
  
  await browser.close();
  log('Browser closed');
}

main().catch(err => {
  log('Error: ' + err.message);
  process.exit(1);
});