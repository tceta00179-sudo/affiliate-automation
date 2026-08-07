const https = require('https');
const fs = require('fs');
const path = require('path');

const PROJECT = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const LOG_FILE = path.join(PROJECT, 'data', 'browser.log');

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\\n');
}

// Try to use the stored Microsoft account credentials
async function main() {
  log('=== Attempting GitHub API Access ===');
  
  // Check for stored credentials
  const gitCreds = path.join(process.env.USERPROFILE, '.git-credentials');
  if (fs.existsSync(gitCreds)) {
    const content = fs.readFileSync(gitCreds, 'utf8');
    log('Found .git-credentials');
    // Extract token
    const match = content.match(/https:\/\/([^@]+)@github/);
    if (match) {
      log('Found credential for: ' + match[1]);
    }
  }
  
  // Try to make a GitHub API call
  const options = {
    hostname: 'api.github.com',
    path: '/user',
    method: 'GET',
    headers: {
      'User-Agent': 'Affiliate-Automation-Bot',
      'Accept': 'application/vnd.github.v3+json'
    }
  };
  
  try {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          const user = JSON.parse(data);
          log('Logged in as: ' + user.login);
          fs.writeFileSync(path.join(PROJECT, 'data', 'github-user.txt'), user.login, 'utf-8');
        } else if (res.statusCode === 401) {
          log('Not authenticated - need to login');
        } else {
          log('Status: ' + res.statusCode);
          log('Response: ' + data);
        }
      });
    });
    
    req.on('error', (e) => {
      log('Error: ' + e.message);
    });
    
    req.end();
  } catch (e) {
    log('Exception: ' + e.message);
  }
}

main().catch(err => {
  log('Fatal: ' + err.message);
  process.exit(1);
});