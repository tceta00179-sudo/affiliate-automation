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
  log('=== Deep Affiliate Analysis ===');
  
  const browser = await chromium.launch({
    headless: false,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  
  const page = await browser.newPage();
  
  try {
    // Navigate to Amazon Associates
    await page.goto('https://affiliate-program.amazon.com/', { waitUntil: 'networkidle', timeout: 30000 });
    log('Page loaded: ' + page.url());
    
    // Take screenshot
    await page.screenshot({ path: path.join(PROJECT, 'data', 'amazon-full.png'), fullPage: true });
    log('Screenshot saved');
    
    // Get all text content
    const textContent = await page.evaluate(() => document.body.innerText);
    log('Page text length: ' + textContent.length);
    
    // Look for common affiliate patterns
    const patterns = ['tag=', 'assocTag', 'affiliate', 'tracking-id', 'TAGID'];
    const foundPatterns = patterns.filter(p => textContent.includes(p));
    log('Found patterns: ' + foundPatterns.join(', '));
    
    // Extract any IDs that look like affiliate tags
    const tagMatches = textContent.match(/[a-zA-Z0-9]{2}-20/g);
    if (tagMatches) {
      log('Potential affiliate tags: ' + [...new Set(tagMatches)].join(', '));
    }
    
    // Check for logged in user
    const isInProfile = page.url().includes('profile') || page.url().includes('account');
    log('In profile page: ' + isInProfile);
    
    // Get all links
    const links = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('a')).map(a => ({
        text: a.textContent.trim().substring(0, 50),
        href: a.href
      }));
    });
    
    log('Total links: ' + links.length);
    links.filter(l => l.href.includes('assoc') || l.href.includes('tag') || l.text.includes('Link') || l.text.includes('Ãö')).slice(0, 10).forEach(l => {
      log('Link: ' + l.text + ' -> ' + l.href);
    });
    
    // Check for API page
    await page.goto('https://affiliate-program.amazon.com/api', { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});
    log('API page URL: ' + page.url());
    await page.screenshot({ path: path.join(PROJECT, 'data', 'api-page.png') }).catch(() => {});
    
    // Check for links page
    await page.goto('https://affiliate-program.amazon.com/links', { waitUntil: 'networkidle', timeout: 15000 }).catch(() => {});
    log('Links page URL: ' + page.url());
    await page.screenshot({ path: path.join(PROJECT, 'data', 'links-page.png') }).catch(() => {});
    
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