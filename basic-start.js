// Most basic script to start Expo
console.log('Starting Expo with the most basic approach...');

const { spawn } = require('child_process');
const path = require('path');

// Path to the Expo CLI executable
const expoBin = path.join(__dirname, 'node_modules', '.bin', 'expo.cmd');

// Spawn the process with minimal arguments
const expoProcess = spawn(expoBin, ['start', '--no-dev', '--minify'], {
  stdio: 'inherit',
  shell: true
});

// Handle process exit
expoProcess.on('close', (code) => {
  console.log(`Expo process exited with code ${code}`);
  process.exit(code);
});