// Modern script to start Expo using npx (recommended approach)
console.log('Starting Expo using the recommended approach...');

const { spawn } = require('child_process');

// Use npx to run the local expo CLI without NODE_OPTIONS
const expoProcess = spawn('npx', ['expo', 'start'], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
expoProcess.on('close', (code) => {
  console.log(`Expo process exited with code ${code}`);
  process.exit(code);
});