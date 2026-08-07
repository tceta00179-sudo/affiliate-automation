const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const PRODUCTS_FILE = path.join(PROJECT, 'data', 'products.js');
const LOG_FILE = path.join(PROJECT, 'data', 'browser.log');

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\\n');
}

async function main() {
  log('Extracting affiliate information...');
  
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  
  const page = await browser.newPage();
  
  try {
    await page.goto('https://affiliate-program.amazon.com/', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Get page content
    const content = await page.content();
    
    // Look for affiliate tag
    const tagMatch = content.match(/tag=([a-zA-Z0-9-]+)/);
    if (tagMatch) {
      log('Found affiliate tag: ' + tagMatch[1]);
    } else {
      log('No affiliate tag found in page content');
    }
    
    // Get all links
    const links = await page.evaluate(() => {
      const anchors = document.querySelectorAll('a[href]');
      return Array.from(anchors).map(a => a.href).filter(h => h.includes('assoc') || h.includes('tag'));
    });
    
    log('Found ' + links.length + ' affiliate-related links');
    links.forEach((l, i) => log('Link ' + (i+1) + ': ' + l));
    
    // Check for API keys
    const apiKeys = await page.evaluate(() => {
      const elements = document.querySelectorAll('[id*="api"], [name*="api"], [class*="api"]');
      return Array.from(elements).map(e => e.textContent || e.value || e.getAttribute('id') || e.getAttribute('name'));
    });
    
    log('API-related elements: ' + apiKeys.length);
    
    await page.screenshot({ path: path.join(PROJECT, 'data', 'amazon-dashboard.png'), fullPage: true });
    
  } catch (err) {
    log('Error: ' + err.message);
  } finally {
    await browser.close();
    log('Done');
  }
}

main().catch(err => {
  log('Fatal: ' + err.message);
  process.exit(1);
});