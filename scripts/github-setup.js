const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const LOG_FILE = path.join(PROJECT, 'data', 'browser.log');

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\\n');
}

async function main() {
  log('=== GitHub Repository Setup ===');
  
  const browser = await chromium.launch({
    headless: false,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    // Go to GitHub
    await page.goto('https://github.com', { waitUntil: 'networkidle' });
    log('Navigated to GitHub');
    
    // Check if logged in
    if (page.url().includes('login')) {
      log('Please sign in to GitHub manually...');
      await page.screenshot({ path: path.join(PROJECT, 'data', 'github-login.png'), fullPage: true });
      
      // Wait for login
      await page.waitForURL('**github.com**', { timeout: 180000 });
      log('Logged in to GitHub');
    }
    
    // Get username
    const username = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="profile-username"]');
      return el ? el.textContent : null;
    });
    log('GitHub username: ' + username);
    
    // Create new repository
    await page.goto('https://github.com/new', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(PROJECT, 'data', 'github-new-repo.png') });
    
    // Fill in repo details
    await page.fill('#repository-name-input', 'affiliate-automation');
    await page.check('#repository-visibility-public');
    await page.click('[type="submit"]');
    
    // Wait for repo to be created
    await page.waitForURL('**/affiliate-automation', { timeout: 30000 });
    log('Repository created: ' + page.url());
    
    await page.screenshot({ path: path.join(PROJECT, 'data', 'github-repo-created.png'), fullPage: true });
    
    // Get the repo URL
    const repoUrl = page.url();
    log('Repo URL: ' + repoUrl);
    
    // Save the repo URL
    fs.writeFileSync(path.join(PROJECT, 'data', 'github-repo.txt'), repoUrl, 'utf-8');
    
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