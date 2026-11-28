@echo off
title EcomNext AI - WhatsApp bridge
echo.
echo  EcomNext AI WhatsApp bridge
echo  ---------------------------
echo  Needs Node.js 20 or newer (https://nodejs.org).
echo.
if "%ECOMNEXT_URL%"=="" set /p ECOMNEXT_URL= Your EcomNext link (e.g. https://ecomnext-ai.onrender.com): 
if "%AGENT_INBOUND_TOKEN%"=="" set /p AGENT_INBOUND_TOKEN= Bridge token (Render, Environment, AGENT_INBOUND_TOKEN): 
cd /d "%~dp0"
if not exist node_modules (
  echo  Installing, one time only...
  call npm install --silent
)
echo.
echo  Scan the QR code with the company phone: WhatsApp, Linked devices, Link a device.
echo  Name each courier group after its courier, e.g. "EcomNext x Xpressbees".
echo.
node index.mjs
pause
