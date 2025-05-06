// Script to start Metro bundler directly
console.log('Starting Metro bundler directly...');

const { spawn } = require('child_process');
const path = require('path');

// Path to the Metro CLI executable
const metroCLIPath = path.resolve(__dirname, 'node_modules/.bin/metro.cmd');
const metroConfig = path.resolve(__dirname, 'metro.config.js');

// Spawn the Metro CLI process
const metroProcess = spawn(metroCLIPath, ['--config', metroConfig], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
metroProcess.on('close', (code) => {
  console.log(`Metro process exited with code ${code}`);
  process.exit(code);
});