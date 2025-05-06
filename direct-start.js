// Direct script to start the Metro bundler without relying on Expo CLI
console.log('Starting Metro bundler directly...');

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Path to the Metro CLI executable
const metroCLIPath = path.resolve(__dirname, 'node_modules/.bin/metro.cmd');

// Check if Metro CLI exists
if (!fs.existsSync(metroCLIPath)) {
  console.log('Metro CLI not found, falling back to Expo CLI...');
  
  // Use npx to run the local expo CLI (recommended approach)
  const expoProcess = spawn('npx', ['expo', 'start'], {
    stdio: 'inherit',
    shell: true
  });
  
  // Handle process exit
  expoProcess.on('close', (code) => {
    process.exit(code);
  });
} else {
  // Spawn the Metro CLI process
  const metroProcess = spawn(metroCLIPath, ['--config', 'metro.config.js'], {
    stdio: 'inherit',
    shell: true
  });
  
  // Handle process exit
  metroProcess.on('close', (code) => {
    process.exit(code);
  });
}