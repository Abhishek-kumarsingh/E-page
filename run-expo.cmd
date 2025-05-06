@echo off
echo Starting Expo...
cd %~dp0
set NODE_OPTIONS=--no-warnings --experimental-specifier-resolution=node
node_modules\.bin\expo.cmd start