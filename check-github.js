const https = require('https');

// Check for GitHub credentials in common locations
const fs = require('fs');
const os = require('os');
const path = require('path');

const userProfile = os.homedir();
console.log('User profile: ' + userProfile);

// Check for .netrc or git credentials
const gitCreds = path.join(userProfile, '.git-credentials');
if (fs.existsSync(gitCreds)) {
  console.log('Found .git-credentials');
  const content = fs.readFileSync(gitCreds, 'utf8');
  console.log(content.substring(0, 500));
}

// Check for GitHub CLI config
const ghConfig = path.join(userProfile, '.config', 'github-cli', 'hosts.yml');
if (fs.existsSync(ghConfig)) {
  console.log('Found GitHub CLI config');
}

// Check for GitHub token in environment
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
if (token) {
  console.log('GitHub token found in environment');
} else {
  console.log('No GitHub token found');
}