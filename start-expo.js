// Modern script to start Expo using npx
console.log('Starting Expo using npx (recommended approach)...');

const { spawn } = require('child_process');

// Use npx to run the local expo CLI (recommended approach)
const expoProcess = spawn('npx', ['expo', 'start'], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
expoProcess.on('close', (code) => {
  process.exit(code);
});