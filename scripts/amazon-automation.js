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
  log('=== Amazon Associates Automation ===');
  
  const browser = await chromium.launch({
    headless: false,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  
  const page = await browser.newPage();
  
  try {
    await page.goto('https://affiliate-program.amazon.com/', { waitUntil: 'networkidle', timeout: 30000 });
    log('Navigated to Amazon Associates');
    
    await page.screenshot({ path: path.join(PROJECT, 'data', 'amazon-home.png'), fullPage: true });
    log('Screenshot saved');
    
    const url = page.url();
    log('URL: ' + url);
    
    const title = await page.title();
    log('Title: ' + title);
    
    if (url.includes('login')) {
      log('Login required');
      await page.screenshot({ path: path.join(PROJECT, 'data', 'login-page.png') });
    } else {
      log('Logged in successfully');
      await page.screenshot({ path: path.join(PROJECT, 'data', 'dashboard.png') });
      
      const content = await page.content();
      const tagMatch = content.match(/tag=([a-zA-Z0-9-]+)/);
      if (tagMatch) {
        log('Found affiliate tag: ' + tagMatch[1]);
      }
    }
    
    await page.waitForTimeout(3000);
    await page.screenshot({ path: path.join(PROJECT, 'data', 'final.png') });
    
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