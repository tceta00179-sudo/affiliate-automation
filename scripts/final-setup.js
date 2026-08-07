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
  log('=== Final Affiliate Setup ===');
  
  const browser = await chromium.launch({
    headless: false,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  
  const page = await browser.newPage();
  
  try {
    await page.goto('https://affiliate-program.amazon.com/', { waitUntil: 'networkidle', timeout: 30000 });
    log('Navigated to Amazon Associates');
    
    await page.waitForTimeout(2000);
    
    const currentUrl = page.url();
    log('Current URL: ' + currentUrl);
    
    if (currentUrl.includes('login')) {
      log('NOT LOGGED IN - User needs to sign in');
      await page.screenshot({ path: path.join(PROJECT, 'data', 'login-required.png'), fullPage: true });
    } else {
      log('Logged in successfully!');
      await page.screenshot({ path: path.join(PROJECT, 'data', 'dashboard-final.png'), fullPage: true });
      
      // Extract all text and look for affiliate tag
      const textContent = await page.evaluate(() => document.body.innerText);
      
      // Look for tag pattern
      const tagMatches = textContent.match(/[a-zA-Z0-9]{2}-20/g);
      if (tagMatches) {
        const uniqueTags = [...new Set(tagMatches)];
        log('Found affiliate tags: ' + uniqueTags.join(', '));
        
        // Save to a separate file
        fs.writeFileSync(path.join(PROJECT, 'data', 'affiliate-tag.txt'), uniqueTags.join('\\n'), 'utf-8');
        log('Saved tags to affiliate-tag.txt');
      }
      
      // Navigate to links page to get actual affiliate links
      try {
        await page.goto('https://affiliate-program.amazon.com/links', { waitUntil: 'networkidle', timeout: 15000 });
        await page.screenshot({ path: path.join(PROJECT, 'data', 'links-final.png') });
        
        const linksText = await page.evaluate(() => document.body.innerText);
        const linksTag = linksText.match(/[a-zA-Z0-9]{2}-20/);
        if (linksTag) {
          log('Affiliate tag from links page: ' + linksTag[0]);
        }
      } catch (e) {
        log('Could not access links page: ' + e.message);
      }
    }
    
  } catch (err) {
    log('Error: ' + err.message);
  } finally {
    await browser.close();
    log('Browser closed');
  }
}

main().catch(err => {
  log('Fatal: ' + err.message);
  process.exit(1);
});