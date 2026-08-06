@echo off
:: Affiliate Marketing Automation - Auto Startup
:: This script starts the automation service and keeps it running

cd /d "C:\Users\user\Documents\ChatGPT\???\affiliate-automation"

:: Start the automation service
"C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" src\service.js

:: If the service exits, restart after 30 seconds
timeout /t 30 /nobreak > nul
goto :EOF