import os
d = r'C:\\Users\\user\\Documents\\ChatGPT\\行銷聯盟2\\affiliate-automation'
content = '''const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const PROJECT_DIR = 'C:/Users/user/Documents/ChatGPT/行銷聯盟2/affiliate-automation';
const LOG_FILE = path.join(PROJECT_DIR, 'data', 'automation.log');
const NODE_BIN = 'C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe';

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\\n');
}

function runWorkflow() {
  try {
    log('Starting automation workflow...');
    execSync(NODE_BIN + ' ' + path.join(PROJECT_DIR, 'src/index.js') + ' full', {
      cwd: PROJECT_DIR,
      encoding: 'utf8',
      timeout: 120000
    });
    log('Workflow completed successfully');
  } catch (e) {
    log('Error: ' + e.message);
  }
}

runWorkflow();
setInterval(runWorkflow, 12 * 60 * 60 * 1000);
process.on('SIGINT', () => { log('Shutting down...'); process.exit(0); });
'''
with open(os.path.join(d, 'src', 'service.js'), 'w', encoding='utf-8') as f:
    f.write(content)
print('service.js written')