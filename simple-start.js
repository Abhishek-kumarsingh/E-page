// Simplest possible script to start Expo
console.log('Starting Expo with the simplest approach...');

const { spawn } = require('child_process');

// Use npx to run the local expo CLI
const expoProcess = spawn('npx', ['expo', 'start'], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
expoProcess.on('close', (code) => {
  console.log(`Expo process exited with code ${code}`);
  process.exit(code);
});