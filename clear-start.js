// Script to clear cache and start Expo
console.log('Clearing cache and starting Expo...');

const { spawn } = require('child_process');

// Use npx to run the local expo CLI with --clear flag
const expoProcess = spawn('npx', ['expo', 'start', '--clear'], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
expoProcess.on('close', (code) => {
  console.log(`Expo process exited with code ${code}`);
  process.exit(code);
});