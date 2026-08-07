const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const LOG_FILE = path.join(PROJECT, 'data', 'browser.log');
const GIT_EXE = 'C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/git/cmd/git.exe';

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\\n');
}

async function main() {
  log('=== GitHub Repository Creation ===');
  
  const browser = await chromium.launch({
    headless: false,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    await page.goto('https://github.com', { waitUntil: 'networkidle' });
    log('Navigated to GitHub');
    
    if (page.url().includes('login')) {
      log('Not logged in - please sign in manually');
      await page.screenshot({ path: path.join(PROJECT, 'data', 'github-login.png'), fullPage: true });
      log('Waiting for login...');
      await page.waitForURL('**github.com**', { timeout: 180000 });
      log('Logged in successfully');
    }
    
    const username = await page.evaluate(() => {
      const el = document.querySelector('[data-testid="profile-username"]');
      return el ? el.textContent : null;
    });
    log('GitHub username: ' + username);
    
    await page.goto('https://github.com/new', { waitUntil: 'networkidle' });
    log('Navigate to create repo page');
    
    await page.fill('#repository-name-input', 'affiliate-automation');
    await page.check('#repository-visibility-public');
    await page.click('[type="submit"]');
    
    await page.waitForURL('**/affiliate-automation**', { timeout: 30000 });
    log('Repository created!');
    
    const repoUrl = page.url();
    log('Repo URL: ' + repoUrl);
    
    const match = repoUrl.match(/github\.com\/(\w+)\/(\w+)/);
    if (match) {
      const owner = match[1];
      const repo = match[2];
      log('Owner: ' + owner + ', Repo: ' + repo);
      
      fs.writeFileSync(path.join(PROJECT, 'data', 'github-info.txt'), JSON.stringify({ owner, repo, url: repoUrl }), 'utf-8');
      
      const remoteUrl = 'https://github.com/' + owner + '/' + repo + '.git';
      log('Configuring git remote: ' + remoteUrl);
      
      try { execSync('"' + GIT_EXE + '" remote remove origin', { cwd: PROJECT, stdio: 'ignore' }); } catch(e) {}
      execSync('"' + GIT_EXE + '" remote add origin ' + remoteUrl, { cwd: PROJECT });
      execSync('"' + GIT_EXE + '" push -u origin master', { cwd: PROJECT, stdio: 'inherit' });
      
      log('Pushed to GitHub successfully!');
      log('Repository URL: ' + remoteUrl);
    }
    
    await page.screenshot({ path: path.join(PROJECT, 'data', 'github-repo-created.png'), fullPage: true });
    
  } catch (err) {
    log('Error: ' + err.message);
    try { await page.screenshot({ path: path.join(PROJECT, 'data', 'github-error.png') }); } catch(e) {}
  } finally {
    await browser.close();
    log('Browser closed');
  }
}

main().catch(err => {
  log('Fatal: ' + err.message);
  process.exit(1);
});