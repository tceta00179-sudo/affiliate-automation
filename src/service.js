const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const PROJECT_DIR = 'C:/Users/user/Documents/ChatGPT/¦æ¾PÁp·ù2/affiliate-automation';
const LOG_FILE = path.join(PROJECT_DIR, 'data', 'automation.log');
const NODE_BIN = 'C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe';
const SCRIPT = path.join(PROJECT_DIR, 'src', 'index.js');

function log(msg) {
  const line = '[' + new Date().toISOString() + '] ' + msg;
  console.log(line);
  fs.appendFileSync(LOG_FILE, line + '\n');
}

function runWorkflow() {
  log('Starting automation workflow...');
  const child = spawn(NODE_BIN, [SCRIPT, 'full'], {
    cwd: PROJECT_DIR,
    stdio: ['ignore', 'ignore', 'ignore']
  });
  
  child.on('close', (code) => {
    if (code === 0) {
      log('Workflow completed successfully (PID: ' + child.pid + ')');
    } else {
      log('Workflow exited with code: ' + code);
    }
  });
  
  child.on('error', (err) => {
    log('Error: ' + err.message);
  });
}

// Run immediately
runWorkflow();

// Run every 12 hours
setInterval(runWorkflow, 12 * 60 * 60 * 1000);

log('Affiliate Automation Service v2.0 started');
log('Next run scheduled in 12 hours');

process.on('SIGINT', () => {
  log('Shutting down...');
  process.exit(0);
});
process.on('SIGTERM', () => {
  log('Shutting down...');
  process.exit(0);
});