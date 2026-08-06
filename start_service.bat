@echo off
:: Affiliate Marketing Automation Service
:: Runs continuously in background
:: Regenerates content every 12 hours
:: Deploys to local server on port 3000

cd /d "C:\Users\user\Documents\ChatGPT\???\affiliate-automation"

:: Start the automation service
"C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" src\service.js

exit